# Décisions — site du spa (Lille)

Ce registre ne contient que des décisions **prises par une personne identifiée**.
Un agent n'y inscrit pas de décision à la place du propriétaire. Les choix
techniques de l'agent (traductions de la maquette) sont consignés à part, comme
propositions : `2026-12-05-traduction-maquette.md`.

| Date | Décision | Par | Porte | État |
|---|---|---|---|---|
| 2026-12-08 | Refonte d'après la **maquette du propriétaire** : palette **ivoire et bronze**, Playfair Display et DM Sans, partie de la version Riviera ; remplace Riviera et D ; n'approuve pas le rendu | Propriétaire du dépôt (messages du 2026-12-08 : « repars de la version actuellement versionnée », « la palette ivoire et bronze, comme la maquette ») | G2 — direction | **Décidé** |
| 2026-12-08 | **Pas de logiciel de réservation** : parcours par demande, le spa confirme ; pas de disponibilités en temps réel, d'offres Last Moment, d'avis, de compte client ni de paiement en ligne | Propriétaire du dépôt (message du 2026-12-08 : « Pas de logiciel de reservation ») | Contenu | **Décidé** |
| 2026-12-07 | Palette claire **Riviera** retenue (bleu ciel, cobalt, jaune soleil) à la place des couleurs sombres de D ; structure de D conservée ; n'approuve pas le rendu | Propriétaire du dépôt (message du 2026-12-07 : « Riviera ») | G2 — direction | **Décidé** |
| 2026-12-07 | Refonte : piste **D — Nuit de hammam** retenue (`design.selectedDirection`), remplace A ; n'approuve pas le rendu | Propriétaire du dépôt (message du 2026-12-07) | G2 — direction | **Décidé** |
| 2026-12-05 | Piste **A — Carnet de voyage** retenue (remplacée le 2026-12-07) (`design.selectedDirection`) ; ce choix n'approuve pas le rendu | Propriétaire du dépôt (message du 2026-12-05) | G2 — direction | **Décidé** |
| — | Approbation du rendu final (`design.renderApproval`) après revue des captures | Propriétaire | G2 — rendu | **En attente** |
| 2026-12-09 | Photos **corrigées en couleur** `marrakech-jacuzzi-cc` et `bali-jacuzzi-cc` approuvées ; elles remplacent les originales sur le site (originales conservées, approuvées, non utilisées) | Propriétaire du dépôt (message du 2026-12-09 : « J'approuve les photos corrigées ») | G4 — actifs | **Décidé** |
| 2026-12-09 | Demande d'utiliser l'**image IA de la maquette** comme héros : non retenue par l'agent — une image générée présentée comme le spa tromperait les clients (invariant 7, règle `asset.generated-misleading`) ; photos réelles corrigées en couleur proposées à la place | Demande du propriétaire du dépôt (2026-12-09), refus motivé de l'agent | G4 — actifs | **Non appliquée** |
| — | Logo (fourni avec ses droits) ou maintien du logotype typographique provisoire | Propriétaire | G4 — actifs | **En attente** |
| — | « Last Moment » : (a) lien vers l'outil de réservation, (b) bloc éditorial daté mis à jour à la main, (c) retiré | Propriétaire | Contenu | **En attente** — retiré en attendant |
| — | URL de l'outil de réservation (et de l'espace client, de la vente de cartes cadeaux) | Propriétaire | Faits | **En attente** — liens vers la demande en attendant |
| 2026-12-05 | Déployer une **préversion** sur le VPS du propriétaire, commandes lancées par lui (`deploy/preview/`) ; `https://spa.beaverdata.eu` sous `/opt/spa-mouad`, protégée par mot de passe | Propriétaire du dépôt (messages des 2026-12-05 et 2026-12-07) | Publication | **En ligne** (401 / 200 observés le 2026-12-07 ; accès libre ensuite, voir ligne suivante) |
| 2026-12-07 | Préversion en **accès libre** (mot de passe retiré) ; reste non indexée (`noindex`) ; formulaire sans envoi réel, bandeau avec le téléphone | Propriétaire du dépôt (message du 2026-12-07 : « peux-tu retirer le user / mdp » ; « Il faut accéder sans user ») | Publication | **En place** (200 sans identifiants observé le 2026-12-07) |
| 2026-12-07 | Les 26 faits `proposed` du brief sont **confirmés** tels qu'écrits (« c'est confirmé ») ; les faits `unknown` restent inconnus | Propriétaire du dépôt (message du 2026-12-07) | Faits | **Décidé** — statut `confirmed`, source ajoutée à chaque fait |
| 2026-12-07 | **10 photos approuvées**, droits accordés (« prises par le spa ») ; `bali-wc` **exclue** (`assets/registry.yaml`) | Propriétaire du dépôt (message du 2026-12-07 : « J'approuve ces photos, prises par le spa, exclure bali-wc ») | Actifs | **Décidé** |
| — | Boîte qui reçoit les demandes (`email.recipient`) et transport SMTP : l'adresse publique de l'ancien site n'en décide pas (invariant 5) | Propriétaire | Faits | **En attente** — capture locale |

Documents :
- `questions-client.md` — les questions à poser au client.
- `2026-12-05-traduction-maquette.md` — maquette → réalisation dans l'usine.
- `2026-12-05-polices.md` — polices et leur provenance.
- `limites-moteur.md` — limites du moteur rencontrées, à remonter à l'usine.
- `critique-2026-12-05.md` — critique du premier rendu complet.
- `critique-2026-12-07.md` — critique du rendu piste D.
- `critique-2026-12-08.md` — critique de la refonte ivoire et bronze.
