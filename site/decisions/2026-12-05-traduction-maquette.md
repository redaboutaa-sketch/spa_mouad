# Traduction de la maquette dans l'usine — propositions de l'agent (2026-12-05)

La maquette est une référence de structure et d'ambiance, pas un actif : aucune
de ses images, ni son logo, ses prix ou ses créneaux n'est repris. Le site est
statique (pas de base de données, de compte client, ni de paiement) et la CSP
interdit scripts, iframes et formulaires vers d'autres domaines.

| Maquette | Réalisation | Pourquoi |
|---|---|---|
| Menu « Nos univers » (déroulant) | `<details>` dans l'en-tête (`layouts/Site.astro`), liens vers `/marrakech/` et `/bali/` ; un petit script referme le menu (Échap, clic ailleurs) | Fonctionne sans JavaScript |
| « Réserver », « Voir les disponibilités » | `bookingHref()` (`content/site.ts`) : URL de l'outil si le fait `booking.url` est confirmé (même onglet), sinon `/contact/` prérempli (`?espace=`) | URL inconnue à ce jour |
| Barre de recherche (date, participants, durée) | `QuickRequest.astro` : formulaire GET vers `/contact/` (espace, date, personnes) ; la page de demande reprend ces valeurs (JavaScript) dans le formulaire complet, posté à l'endpoint du moteur. Libellé « Demander une disponibilité », note « une demande, pas une réservation ferme » | Pas de données de disponibilité en statique. Sans JavaScript, les valeurs ne sont pas reprises (formulaire vide) |
| Champ durée | Champ texte libre facultatif | Durées inconnues ; un select inventerait l'offre. Deviendra un select quand `offer.durations` sera confirmé |
| Champ date | Champ texte avec consigne « jj/mm/aaaa » | Le moteur n'a pas de type date (`limites-moteur.md`) |
| Participants | Select 1 / 2 / 3 ou plus | Ne présume pas de la capacité (inconnue) |
| « Mon compte » | Retiré | Aucun compte sur un site statique ; à rétablir vers l'espace client de l'outil s'il existe |
| Bandeau de réassurance (5 promesses) | Retiré. Seules « espaces privatifs » et « cartes cadeaux » sont reprises, dans le texte, marquées « à confirmer » | « Paiement en ligne » et « réservation sécurisée » supposent un outil réel ; « voyage sensoriel » n'est pas une information |
| Cartes destinations | Photo, trois équipements (fait), accroche décrivant les photos, bouton vers la page de l'espace + lien de demande | — |
| Pages d'espace | Photo principale, texte descriptif des photos, équipements (fait), galerie, durées / tarifs / capacité (faits, vides signalés), demande | — |
| « Last Moment » (−30 %, 129 € → 89 €, créneaux) | Retiré en attendant votre choix (a / b / c) | Temps réel impossible en statique ; aucun prix ni créneau de démonstration |
| « Cartes cadeaux » | Bloc sur l'accueil + bloc `#cartes-cadeaux` de la page de demande (objet « Une carte cadeau ») | Outil de vente inconnu |
| « Infos pratiques » | Page `/infos-pratiques/` : adresse, accès, horaires, contact, durées, tarifs, fourni, règles, conditions, annulation, paiement — vides signalés en préversion | Faits tous inconnus à ce jour ; pas de FAQ sans réponses confirmées |
| Pages légales | `/mentions-legales/`, `/confidentialite/` ; pas de CGV (aucune vente sur le site) | CGV à prévoir si vente en ligne |
| Logo | Logotype typographique provisoire (Fraunces, capitales), signalé en pied de page | Aucun logo fourni |
| Photo de héros large | Recadrage CSS (`object-fit`) d'une photo réelle (`marrakech-jacuzzi`) ; aucun agrandissement génératif | — |
| Langue | Français seulement | Anglais sur demande |

Animation (`design.motion: subtle`) : un seul `data-motion="enter"` par page
(accroche du héros, ou titre de la page), `stagger` sur les cartes
destinations et les équipements, un seul `reveal` (carte cadeau, accueil).
Transitions entre pages : automatiques (moteur). Pas de boucle, pas de
parallaxe, pas de bibliothèque ajoutée.
