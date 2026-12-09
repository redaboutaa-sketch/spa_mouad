# Correction colorimétrique globale, opérations ponctuelles uniquement
# (aucune opération générative, aucun pixel déplacé ni ajouté).
import sys, numpy as np
from PIL import Image
src, dst, wb_r, wb_b, sat_cyan, lift, gamma, sat = sys.argv[1], sys.argv[2], *map(float, sys.argv[3:9])
a = np.asarray(Image.open(src).convert('RGB')).astype(np.float32) / 255
# 1. balance des blancs (gains par canal)
a[..., 0] *= wb_r; a[..., 2] *= wb_b
a = np.clip(a, 0, 1)
# 2. tons : léger relèvement des ombres, gamma, adoucissement des hautes lumières
a = lift + (1 - lift) * a
a = a ** gamma
a = 1 - (1 - a) ** 1.08
# 3. saturation globale, puis atténuation ciblée des cyans très saturés (eau éclairée)
l = (0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2])[..., None]
a = l + (a - l) * sat
cyan = np.clip((np.minimum(a[..., 1], a[..., 2]) - a[..., 0]) * 2.5, 0, 1)[..., None]
l = (0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2])[..., None]
a = a + (l - a) * cyan * (1 - sat_cyan)
a = np.clip(a, 0, 1)
Image.fromarray((a * 255 + 0.5).astype(np.uint8)).save(dst, 'JPEG', quality=90, progressive=True, optimize=True)
