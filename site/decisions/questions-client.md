# Questions à poser au client

Mise à jour du 2026-12-05 : l'ancien site du spa
(https://www.spa-center-lille.fr/, indiqué par le propriétaire du dépôt) répond
à une partie des questions. Ces réponses sont reportées dans
`brief/brief.yaml` comme faits **proposed**, avec la page source dans
`sourceRefs`. Elles ne sont **pas confirmées** : l'ancien site peut être
périmé et se contredit par endroits. En production, un fait non confirmé
n'apparaît pas ; il suffit donc au client de **valider ou corriger** chaque
ligne ci-dessous.

## A. À valider (trouvé sur l'ancien site)

| # | Sujet | Ce que dit l'ancien site | Fait du brief |
|---|---|---|---|
| 1 | Nom commercial | « Spa Center Lille » | `brand.name` |
| 3 | Adresse | 9 rue du Plat, 59800 Lille | `place.address` |
| 3b | Accès | Entre la gare et le quartier République – Beaux-Arts ; bus, tram, métro ou voiture ; parking | `place.access` |
| 5 | Téléphone | 09 53 71 07 29 | `contact.phone` |
| 5b | E-mail public | spacenter.lille@gmail.com (mentions légales) | `contact.email` |
| 7 | Espaces privatifs | « deux espaces privatifs à thèmes » | `claim.privateSpaces` |
| 9 | Marrakech | Jacuzzi 36 °C, 5 places ; hammam 46 °C à sièges individuels, 6 places ; sauna ~90 °C ; douches, toilettes ; lit à baldaquin et petit canapé oriental | `space.marrakech.equipment` |
| 10 | Bali | Jacuzzi 36 °C, 5 places ; hammam 46 °C avec banquette, 6 places ; sauna ~90 °C ; deux espaces détente (canapé, lit) ; douches, toilettes (+ d'après les photos : lit de massage, mur végétal) | `space.bali.equipment` |
| 11 | Soins | Soin du corps complet 1 h, 75 € ; soin du dos 30 min, 55 € ; massages « non thérapeutiques » | `offer.care` |
| 12 | Durées | Séance de 2 h ; nuitée de 21 h à 11 h | `offer.durations` |
| 12b | Tarifs | 2 h : 110 € pour 2 ; lundi–jeudi avant 17 h : 90 € ; 1 personne : 70 € ; « 2 personnes ou plus : 55 € par personne » ; nuitée avec petit-déjeuner : 250 € pour 2 ; formule sushi 145 € ; formule mignardises 125 € | `offer.pricing` |
| 14 | Paiement | Espèces ou carte bancaire | `payment.methods` |
| 15 | Réservation | Uniquement sur réservation, de préférence 48 h à l'avance, par téléphone ; nuitée : caution et copie de pièce d'identité | `booking.conditions` |
| 15b | Annulation | Acompte non remboursable ; annulation de dernière minute ou absence : somme due débitée | `booking.cancellation` |
| 16 | Cartes cadeaux | En vente sur place ou par téléphone | `giftcards.offer` |
| 19 | Fourni | Serviettes, gel douche, shampoing, sèche-cheveux, cotons-tiges, lingettes démaquillantes ; vestiaires avec miroirs ; corbeille de fruits et collation | `visit.provided` |
| 20 | Règles | Douche avant le jacuzzi ; ni crème, ni huile, ni maquillage ; cheveux longs attachés ; spa déconseillé aux bébés | `visit.rules` |
| 21 | Société | SPA CENTER LILLE, SASU au capital de 1 000 €, RCS Lille Métropole 847 534 781, siège 9 rue du Plat ; directrice de la publication : Kaoutare Chmaati, présidente | `legal.*` |
| 23 | Données | Responsable : SPA CENTER LILLE ; conservation des messages : 3 ans après le dernier contact | `privacy.*` |

## B. Contradictions de l'ancien site (à trancher)
- **Horaires** : « de 10 h à 2 h du matin » (page Prestations) ou « de 10 h à minuit » (FAQ) ? Jours de fermeture ? Seul « tous les jours, uniquement sur réservation » est repris.
- **Tarifs** : la FAQ annonce 55 € par personne dès 2 personnes (soit 110 € à deux), la page Tarifs une « offre semaine » à 90 € du lundi au jeudi avant 17 h. Les deux sont-ils en vigueur ? Le tarif à 3 personnes et plus ?
- **Soins** : l'ancien site annonce « 3 types de soins » mais n'en décrit que deux. Quel est le troisième ? Dans quel espace ont lieu les soins (aucune table de massage sur les photos de Marrakech) ? Qui les pratique ?
- **Sauna de Marrakech** : l'inscription sur la vitre évoque une cabine infrarouge ; l'ancien site parle d'un sauna à 90 °C.

## C. Toujours sans réponse
2. Logo : en existe-t-il un ? Qui en détient les droits ? Fichier vectoriel ?
6. Domaine du nouveau site : reprend-il `spa-center-lille.fr` ? (`network.canonicalOrigin`, redirections de l'ancien site.)
8. Nombre de personnes par séance, minimum et maximum, pour chaque espace (l'ancien site donne la capacité des bassins, pas celle de l'espace).
13. Outil de réservation en ligne ou espace client : aucun sur l'ancien site. Confirmez-vous la réservation par téléphone et par demande écrite seulement (le fait `booking.url` passerait alors en `not_applicable`, par votre décision) ?
14b. Acompte : montant, moment et moyen de paiement.
16b. Cartes cadeaux : montants, validité, vente possible par la demande en ligne ?
17. « Last Moment » : existe-t-il réellement des offres de dernière minute ? Option (a), (b) ou (c) — voir `README.md`.
18. Déroulé d'une séance (accueil, durée effective, ménage entre deux groupes).
20b. Âge minimum précis, contre-indications de santé, alcool, nourriture apportée.
21b. Numéro de TVA intracommunautaire (absent de l'ancien site).
22. Hébergeur du **nouveau** site (l'ancien est chez OVH ; le nouveau dépend du serveur retenu).
23b. Boîte qui reçoit les demandes du formulaire : `spacenter.lille@gmail.com` ou une autre ? Durée de conservation de 3 ans à reconduire ?
24. Fournisseur d'envoi d'e-mails (SMTP) et domaine d'envoi autorisé (SPF/DKIM).
25. CGV : nécessaires si vente en ligne (cartes cadeaux, réservation payante).
26. Autres prestations de l'ancien site (privatisation, nuit insolite, team building) : à présenter sur le nouveau site ?
27. Page Facebook (facebook.com/SPACENTER) : à lier depuis le site ?

## D. Photos
28. Qui a pris les 11 photos ? Le spa en détient-il les droits pour le web ? Autorisation écrite (référence à conserver, jamais publiée).
29. Les photos ont-elles été retouchées (au-delà du traitement automatique du téléphone) ?
30. Accord pour exclure la photo des toilettes (`bali-wc`) ?
31. Existe-t-il des photos en meilleure définition (les fichiers WhatsApp font 1086 px de large) ?

## Ce qui n'est pas repris de l'ancien site
- Les **allégations de santé** (effets sur la peau, la circulation, le système immunitaire, etc.) : non vérifiables, elles ne figurent ni dans le brief ni dans les pages.
- Les **photos et textes** de l'ancien site : aucun n'est copié ; seuls des faits en sont tirés, à confirmer.
