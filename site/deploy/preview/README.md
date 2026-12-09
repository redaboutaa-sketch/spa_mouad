# Préversion sur le VPS (derrière Traefik)

Rien ici n'a été exécuté sur le VPS par un agent. Les commandes sont lancées par
le propriétaire, sur sa demande explicite (préversion, 2026-12-05).

## Constat du serveur (sortie fournie par le propriétaire, 2026-12-05)
- Ubuntu 24.04 ; nginx 1.24 installé sur l'hôte mais sans site actif ; PHP-FPM **8.3** sur l'hôte.
- Ports 80/443 tenus par le conteneur **Traefik** (fournisseur Docker par labels,
  réseau `traefik-public`, entrée `websecure`, résolveur `letsencrypt`).
- De nombreux autres sites en conteneurs ; `/srv/afr-taxi-prod` existe.

Conséquences : on ne touche ni au nginx ni au PHP de l'hôte, ni à Traefik. Le
site tourne dans deux conteneurs dédiés (images de la recette de l'usine, PHP
8.4), sous `/opt/spa-mouad/`, branchés sur `traefik-public` par labels.

## Fichiers
| Fichier | Rôle |
|---|---|
| `profile.json` | profil de release : racine `/opt/spa-mouad/current`, PHP joint par `spa-lille-preview-php:9000`, écoute 8080 en clair (TLS terminé par Traefik) |
| `compose.yaml` | conteneurs `spa-lille-preview-php` et `spa-lille-preview-nginx`, labels Traefik (mot de passe retiré le 2026-12-07, lignes commentées) |
| `nginx-entry.conf` | inclut la configuration nginx de la release active (suit le lien `current`) |

Construction (poste ou CI) :
`npm run release -- --profile vps-nginx --target preview --profile-json site/deploy/preview/profile.json`
puis `npm run qa:release -- --release <dir>`. L'adresse de la préversion est
inscrite dans la release (`network.previewOrigin` du brief) : changer
d'adresse impose une nouvelle release.

## Vérifié en simulation (conteneur de travail, 2026-12-05)
Installation et activation par `factory-deploy` avec ce `compose.yaml` et ces
images : 7 pages en 200, 404 propre, `.env` et `app/` non servis, en-têtes de
sécurité et `X-Robots-Tag: noindex`, formulaire : origine étrangère refusée,
envoi → page « indisponible » (transport de capture injoignable, aucun e-mail
réel). **Non vérifié** : Traefik (image non téléchargeable dans
l'environnement de travail), certificat Let's Encrypt, DNS.

## Déploiement observé (sorties fournies par le propriétaire, 2026-12-07)
- Racine serveur `/opt/spa-mouad` (au lieu de `/srv/spa-lille`, sur demande du propriétaire).
- `factory-deploy install --activate` : release `spa-lille-preview-dc2022b7f392` (SHA-256
  `c2208d85…5db5fb6`) installée et active, conteneurs sains, `nginx -t` réussi.
- DNS : enregistrement A `spa.beaverdata.eu` → `76.13.44.177` ajouté par le
  propriétaire (le premier essai de certificat a échoué : NXDOMAIN).
- Traefik : « The server validated our request », certificat Let's Encrypt obtenu
  après ajout de `tls.domains[0].main` (changement de configuration du routeur).
- `https://spa.beaverdata.eu/` : `401` sans identifiants, `200` avec.
- Mise à jour vers `spa-lille-preview-7ab1e84ae0c0` (faits confirmés) installée et active (précédente : `dc2022b7f392`).
- Mise à jour vers `spa-lille-preview-e9a2f3933111` (piste D) installée et active, conteneurs sains, `nginx -t` réussi (précédente : `7ab1e84ae0c0`).
- Mise à jour vers `spa-lille-preview-fad97709c192` (photos approuvées le 2026-12-07) installée et active, conteneurs sains, `nginx -t` réussi (précédente : `e9a2f3933111`).
- `spa-lille-preview-365ea08beb07` (arches du héros resserrées) a été installée et activée (sortie non transmise ; constatée comme « précédente » à l'installation suivante).
- Mise à jour vers `spa-lille-preview-85dd18ab225d` (bande « Aperçu des deux espaces ») installée et active, conteneurs sains, `nginx -t` réussi (précédente : `365ea08beb07`).
- `spa-lille-preview-86c3664c7774` (palette Riviera) installée et activée (déploiement annoncé par le propriétaire, sortie non transmise).
- **Mot de passe retiré** à la demande du propriétaire (2026-12-07 : « Il faut accéder sans user ») : labels `basicauth` commentés dans `compose.yaml`. Les pages restent en `X-Robots-Tag: noindex, nofollow`. Le formulaire n'envoie rien (transport de capture) : le bandeau le dit et donne le téléphone.
- Mise à jour vers `spa-lille-preview-dc340f5fcf58` (bandeau d'accès libre) installée et active, conteneurs sains, `nginx -t` réussi (précédente : `86c3664c7774`) ; nouveau `compose.yaml` copié ; `https://spa.beaverdata.eu/` répond **200 sans identifiants**.
- `spa-lille-preview-7e5437f2df6a` : archive construite par un agent sur le VPS (`/home/spa-dev/spa_mouad`), branche non poussée, jamais relue ici ; elle était active (constatée comme « précédente » à l'installation suivante), puis remplacée.
- `spa-lille-preview-223e3ab14ef8` (refonte d'après la maquette, ivoire et bronze, 2026-12-08) : construite et auditée (`qa:release` : empreintes conformes, 30 contrôles, 0 bloquant) ; installée et active le 2026-12-08, conteneurs sains, `nginx -t` réussi (précédente : `7e5437f2df6a`).
- `spa-lille-preview-30fb6eaf919e` (photos du héros corrigées en couleur, approuvées le 2026-12-09) : construite et auditée (`qa:release`) ; installée et active le 2026-12-09, conteneurs sains, `nginx -t` réussi (précédente : `223e3ab14ef8`).

Mise à jour : nouvelle archive → même commande `factory-deploy install … --activate`
avec sa propre empreinte ; retour arrière : `FACTORY_ROOT=/opt/spa-mouad factory-deploy rollback --health http://127.0.0.1:18500/ --reload '…'`.

## Limite
Derrière Traefik, nginx voit l'adresse du proxy : le limiteur du formulaire
(5 envois / 10 min par adresse) devient global. Sans effet en préversion sans
envoi ; le profil « derrière un proxy » de l'usine n'existe pas encore
(`decisions/limites-moteur.md`, L13).

## Retirer complètement la préversion
`docker compose -f /opt/spa-mouad/deploy/compose.yaml down` puis
`rm -rf /opt/spa-mouad` (et `/usr/local/bin/factory-deploy` si inutile ailleurs).
