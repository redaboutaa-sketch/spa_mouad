# Pistes de direction — site du spa (Lille)

Trois pistes, jugées sur le contenu réel (faits du brief, photos en attente
d'approbation affichées comme des cadres). **Piste A retenue** par le
propriétaire du dépôt le 2026-12-05 (`design.selectedDirection`). Les
prototypes B et C sont conservés comme trace de la comparaison ; le rendu
final reste à approuver (`design.renderApproval`). Mode de surface (Impeccable) : « Persuade » pour l'accueil et les
pages d'espace, « Read » pour les infos pratiques et les pages légales.

Les prototypes sont servis hors production sous `/prototypes/<nom>/` (le
moteur n'injecte que `design/prototypes/*.astro` ; les feuilles de style des
pistes vivent ici, dans `design/directions/`).

| Piste | Où la voir | Variété | Densité | Mouvement | `design.motion` |
|---|---|---|---|---|---|
| **A — Carnet de voyage** (proche de la maquette) | le site lui-même (`/`, `/marrakech/`, …) — `src/styles/site.css` | 5 | 4 | 3 | `subtle` |
| **B — Nuit tiède** | `/prototypes/direction-b/` — `nuit-tiede.css` | 7 | 3 | 4 | `subtle` |
| **C — Carte d'embarquement** | `/prototypes/direction-c/` — `embarquement.css` | 4 | 7 | 2 | `subtle` |

## A — Carnet de voyage
Reprend la maquette : fond crème, brun cacao, or et ocre, titres à empattements
(Fraunces), accent manuscrit sur un seul mot (« d’évasion », Parisienne), motif
voyage discret (avion + trajet en pointillés, billet comme pictogramme de
« destination »). Héros sombre avec photo à droite, demande rapide en pilule à
cheval sur le bas du héros, deux cartes destinations côte à côte.
Écarts voulus avec la maquette : pas de dégradé sur les boutons (ocre plein,
contraste AA), pas de photo plein cadre sous le texte (lisibilité, et la photo
source fait 1086 px de large), pas de bandeau de réassurance à cinq promesses,
pas de bloc « Last Moment ».

## B — Nuit tiède
Réinterprétation : le spa se vit le soir, à la lumière des lanternes. Fond
presque noir et chaud, titres Newsreader légers et italiques, très grands ;
chaque espace est un chapitre pleine largeur, alternant texte et triptyque de
photos (asymétrie). Couleur d'accent différente par espace (lanterne pour
Marrakech, feuille pour Bali). Aucun motif de billet ; l'évasion passe par la
lumière et l'échelle typographique. Risque : les photos très contrastées
(traitement HDR du téléphone) ressortent fortement sur fond sombre.

## C — Carte d'embarquement
Réinterprétation : le motif « voyage » devient la structure. Chaque espace est
une carte d'embarquement (trajet LIL → RAK / DPS, champs Équipements, Durées,
Tarif, Passagers) dont les champs sont des faits du brief — les vides restent
visibles. Typographie condensée en capitales (IBM Plex Sans Condensed),
sable, bleu canard et terre cuite, plus dense. Risque : ton plus ludique que
« spa », et les codes d'aéroport sont réels (décoratifs, à valider).

## Ce que les trois partagent
Pas de texte en dégradé, pas de verre dépoli, pas de halo ; animation : un seul
`data-motion="enter"` par page (accroche), `stagger` sur les destinations et
les équipements, un `reveal` (carte cadeau) sur l'accueil.

## Refonte du 2026-12-07 — pistes D et E
Demande du propriétaire : la piste A fait « trop générique » (fond crème, brun,
ocre, serif : trop proche de l'identité visuelle de Claude). Deux pistes
nouvelles, tirées des couleurs et matières des photos du client, à choisir :

| Piste | Où la voir | Variété | Densité | Mouvement | `design.motion` |
|---|---|---|---|---|---|
| **D — Nuit de hammam** | `/prototypes/direction-d/` — `nuit-hammam.css` | 6 | 4 | 4 | `subtle` |
| **E — Zellige et bambou** | `/prototypes/direction-e/` — `zellige.css` | 7 | 5 | 3 | `subtle` |

**D** : fond sombre vert-noir (le spa est ouvert le soir, on le choisit souvent
le soir), laiton pour l'action, arches en tête des photos (portes et niches du
hammam), Marrakech en rose d'enduit, Bali en jade du mur végétal. Gloock
(titres à fort contraste) + Hanken Grotesk.
**E** : clair et franc, aplats de couleur, carreaux à joints visibles, angles
nets, étoile à huit branches du zellige dessinée pour le site ; Marrakech en
terre cuite et rouge du verre du sauna, Bali en bleu de la mosaïque.
Bricolage Grotesque seule (titres étroits, très gras).
Rien n'est choisi à la place du propriétaire. La piste « Taste Skill » n'est
pas utilisée : cette référence a été refusée par l'usine (verrou des skills,
ADR 0006).

**2026-12-07 : piste D retenue par le propriétaire.** Les prototypes et feuilles de B, C et E sont retirés (historique git) ; `site.css` porte désormais la piste D.

## Palettes claires proposées (2026-12-07)
Demande du propriétaire : « couleurs moins sombres et joviales », la piste D
paraissant « vieux jeu ». Structure, arches, typographie et photos inchangées ;
seules les couleurs changent (`palettes/*.css`, surcharges des variables de
`src/styles/site.css`). Captures : `palettes/<nom>-{accueil,espaces,marrakech,mobile}.webp`,
rendues dans une copie locale du site (rien de publié).

| Palette | Fond | En-tête | Bouton | Marrakech | Bali |
|---|---|---|---|---|---|
| **Lagon** | blanc d'eau `#f4fbfa` | turquoise profond | corail | terre cuite | vert feuille |
| **Sorbet** | rose poudré `#fff6f4` | aubergine | mandarine | framboise | menthe |
| **Riviera** | bleu ciel `#f5f9ff` | cobalt | jaune soleil | orange brûlé | émeraude |

Contrastes calculés pour chacune (texte ≥ 4,5:1, icônes et bordures de champ
≥ 3:1) : tous conformes.

**Choix du propriétaire (2026-12-07) : Riviera**, reportée dans `src/styles/site.css`.

## 2026-12-08 — refonte d'après la maquette du propriétaire
Remplace la piste D et la palette Riviera. Palette ivoire `#faf8f4`, sable
`#e9dfd2`, bronze `#a17d56` (accents), brun profond `#49392f` (texte, pied de
page), blanc ; boutons bronze foncé `#8a6843` (texte blanc ≥ 4,5:1, le bronze
de la maquette n'atteint pas ce contraste avec du blanc). Titres Playfair
Display, texte DM Sans, boutons légèrement arrondis. Accueil : grande photo
réelle voilée, barre de demande (destination, date, participants, durée),
points forts, cartes « destination », aperçu animé, cartes cadeaux, venir ;
barre « Réserver » fixe sur mobile. Sans logiciel de réservation : pas de
disponibilités en temps réel, d'offres « Last Moment », d'avis, de compte
client, de paiement ni de vente de carte cadeau en ligne. La piste D
(`prototypes/direction-d.astro`, `directions/nuit-hammam.css`) est retirée.
