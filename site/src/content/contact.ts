/** Textes du parcours de demande. Honnêtes sur le niveau de preuve de l'envoi. */
import type { ErrorCode } from '@engine/form-client';

export const contact = {
  title: 'Demander une disponibilité',
  description: 'Demandez une disponibilité pour l’espace Marrakech ou l’espace Bali, ou une carte cadeau.',
  h1: 'Demander une disponibilité',
  intro: 'Choisissez un espace, une date et le nombre de personnes : le spa vous répond pour confirmer ou proposer un autre créneau. Ce formulaire n’est pas une réservation ferme et aucun paiement n’est demandé ici.',
  optional: '(facultatif)',
  submit: 'Envoyer la demande',
  sending: 'Envoi en cours…',
  summary: 'La demande n’a pas été envoyée. À corriger :',
  choose: 'Choisir…',
  errors: {
    required: 'Ce champ est obligatoire.',
    too_long: 'Ce texte est trop long.',
    invalid_email: 'Cette adresse e-mail n’est pas valide.',
    invalid_tel: 'Ce numéro n’est pas valide.',
    invalid_option: 'Choisissez une valeur de la liste.',
    invalid_chars: 'Ce champ contient des caractères non acceptés.',
    unexpected_field: 'Champ inattendu.',
    not_a_string: 'Valeur non acceptée.',
  } satisfies Record<ErrorCode, string>,
  accepted: 'Votre demande a été acceptée par notre serveur d’envoi (référence {ref}). Cela ne garantit pas encore sa réception : sans réponse de notre part, contactez directement le spa.',
  unavailable: 'L’envoi est momentanément impossible. Vos saisies sont conservées : réessayez plus tard, ou contactez directement le spa.',
  network: 'La connexion a échoué. Vos saisies sont conservées : réessayez, ou contactez directement le spa.',
  giftTitle: 'Cartes cadeaux',
  giftBody: 'Pour offrir un moment dans l’un des deux espaces, choisissez « Une carte cadeau » dans le formulaire et précisez l’occasion ou le montant souhaité. Le spa vous indiquera les modalités.',
  directTitle: 'Contacter le spa',
  privacyTitle: 'Vos données',
  privacy: 'Les informations de ce formulaire servent uniquement à répondre à votre demande. Elles ne sont ni revendues ni utilisées pour de la prospection.',
  retention: 'Durée de conservation :',
};

export const results = {
  accepted: { title: 'Demande transmise', h1: 'Demande transmise à notre serveur d’envoi', body: ['Votre demande a été acceptée par notre serveur d’envoi. Cela ne garantit pas encore sa réception, ni la disponibilité demandée.', 'Sans réponse de notre part, contactez directement le spa.'] },
  invalid: { title: 'Demande à corriger', h1: 'Certaines informations n’ont pas été acceptées', body: ['Un champ obligatoire est vide ou trop long, ou une adresse e-mail n’est pas valide. Rien n’a été envoyé.', 'Revenez à la page précédente : votre navigateur conserve généralement vos saisies.'] },
  unavailable: { title: 'Envoi impossible', h1: 'L’envoi est momentanément impossible', body: ['Votre demande n’a pas pu être transmise. Rien n’a été envoyé.', 'Réessayez plus tard, ou contactez directement le spa.'] },
  back: 'Revenir au formulaire',
  home: 'Retour à l’accueil',
};
