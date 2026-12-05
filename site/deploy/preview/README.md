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
8.4), sous `/srv/spa-lille/`, branchés sur `traefik-public` par labels.

## Fichiers
| Fichier | Rôle |
|---|---|
| `profile.json` | profil de release : racine `/srv/spa-lille/current`, PHP joint par `spa-lille-preview-php:9000`, écoute 8080 en clair (TLS terminé par Traefik) |
| `compose.yaml` | conteneurs `spa-lille-preview-php` et `spa-lille-preview-nginx`, labels Traefik, mot de passe de préversion |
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

## Limite
Derrière Traefik, nginx voit l'adresse du proxy : le limiteur du formulaire
(5 envois / 10 min par adresse) devient global. Sans effet en préversion sans
envoi ; le profil « derrière un proxy » de l'usine n'existe pas encore
(`decisions/limites-moteur.md`, L13).

## Retirer complètement la préversion
`docker compose -f /srv/spa-lille/deploy/compose.yaml down` puis
`rm -rf /srv/spa-lille` (et `/usr/local/bin/factory-deploy` si inutile ailleurs).
