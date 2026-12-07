// Aperçus WebP allégés des captures de revue : node site/design/captures/apercu.mjs <source> <destination> <largeur>
import sharp from 'sharp';
import { readdirSync } from 'node:fs';
const [src, dst, w] = process.argv.slice(2);
for (const f of readdirSync(src).filter((f) => f.endsWith('.png'))) {
  const img = sharp(`${src}/${f}`); const m = await img.metadata();
  const width = Math.min(+w, m.width);
  // Pages très hautes : on garde au plus 3 écrans (WebP limité à 16383 px).
  const maxH = Math.round(width * (m.width > 1000 ? 1.9 : 6));
  let p = sharp(`${src}/${f}`).resize({ width });
  const h = Math.round(m.height * width / m.width);
  if (h > maxH) p = sharp(await p.toBuffer()).extract({ left: 0, top: 0, width, height: maxH });
  await p.webp({ quality: 62 }).toFile(`${dst}/${f.replace('.png', '.webp')}`);
}
