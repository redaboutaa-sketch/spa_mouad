/**
 * Contenus du site. Règle : tout ce qui décrit le client vient d'un fait du
 * brief (`virtual:factory/config`) ; les textes ci-dessous sont éditoriaux et
 * ne décrivent que ce que montrent les photos. Aucun prix, horaire, durée ni
 * capacité n'est écrit ici.
 */
import type { ResolvedConfig } from '@engine/astro';

export const routes = {
  home: '/',
  marrakech: '/marrakech/',
  bali: '/bali/',
  infos: '/infos-pratiques/',
  contact: '/contact/',
  giftcards: '/contact/#cartes-cadeaux',
  legal: '/mentions-legales/',
  privacy: '/confidentialite/',
} as const;

export type SpaceId = 'marrakech' | 'bali';
export type IconName =
  | 'jacuzzi' | 'sauna' | 'hammam' | 'douche' | 'repos' | 'massage' | 'vegetal' | 'eau'
  | 'ticket' | 'plane' | 'calendar' | 'people' | 'clock' | 'gift' | 'pin' | 'arrow' | 'chevron' | 'lock' | 'mail' | 'phone';

export interface PhotoRef {
  /** Identifiant dans assets/registry.yaml. */
  id: string;
  /** Légende courte affichée sur le cadre tant que la photo n'est pas approuvée. */
  label: string;
}

export interface Space {
  id: SpaceId;
  name: string;
  path: string;
  /** Fait du brief portant la liste des équipements (valeur : objet clé → libellé). */
  equipmentFact: string;
  capacityFact: string;
  /** Texte éditorial : ne décrit que ce que montrent les photos. */
  tagline: string;
  intro: string[];
  /** Accroche courte de la carte « destination » (maquette du 2026-12-08). */
  cardTagline: string;
  /** Équipements résumés pour la carte (repris des faits d'équipement). */
  highlights: string[];
  photos: PhotoRef[];
}

export const spaces: Record<SpaceId, Space> = {
  marrakech: {
    id: 'marrakech',
    name: 'Marrakech',
    path: routes.marrakech,
    equipmentFact: 'space.marrakech.equipment',
    capacityFact: 'space.marrakech.capacity',
    tagline: 'Murs ocre, lanternes ajourées et souvenirs du Maroc, autour d’un jacuzzi éclairé.',
    intro: [
      'Un espace aux couleurs chaudes : enduits rose orangé, suspensions en métal ajouré, tables basses en fer forgé et une mosaïque de photographies du Maroc.',
      'Le jacuzzi occupe la pièce principale ; le sauna, le hammam et la douche sont réunis dans la salle voisine.',
    ],
    cardTagline: 'Une escapade orientale au cœur de Lille.',
    highlights: ['Jacuzzi', 'Hammam', 'Sauna', 'Espace détente privatif'],
    photos: [
      { id: 'marrakech-jacuzzi-cc', label: 'Jacuzzi éclairé, lit en fer forgé au fond' },
      { id: 'marrakech-salle-sauna', label: 'Salle du sauna, porte vitrée rouge' },
      { id: 'marrakech-hammam', label: 'Cabine de hammam derrière sa porte vitrée' },
      { id: 'marrakech-sauna-douche', label: 'Sauna et douche carrelée de noir' },
      { id: 'marrakech-couloir', label: 'Couloir d’entrée, murs rose orangé' },
    ],
  },
  bali: {
    id: 'bali',
    name: 'Bali',
    path: routes.bali,
    equipmentFact: 'space.bali.equipment',
    capacityFact: 'space.bali.capacity',
    tagline: 'Bambou, mur végétal et bois clair, du jacuzzi au lit de massage.',
    intro: [
      'Un espace aux tons de bois et de verdure : plafond et parois en bambou, mur végétal au-dessus du jacuzzi, lanternes posées au sol.',
      'Le hammam carrelé, le sauna en bois et la salle d’eau prolongent la pièce du jacuzzi ; un lit de massage est installé dans une alcôve de bambou.',
    ],
    cardTagline: 'Une immersion tropicale pour oublier le quotidien.',
    highlights: ['Jacuzzi', 'Hammam', 'Sauna', 'Deux espaces détente', 'Lit de massage'],
    photos: [
      { id: 'bali-jacuzzi-cc', label: 'Jacuzzi sous le mur végétal' },
      { id: 'bali-lit-massage', label: 'Lit de massage dans l’alcôve de bambou' },
      { id: 'bali-hammam', label: 'Hammam carrelé, banquette en mosaïque' },
      { id: 'bali-douche', label: 'Douche à deux colonnes, carrelage bleu' },
      { id: 'bali-sauna-lavabo', label: 'Lavabo et sauna en bois clair' },
    ],
  },
};

export const equipmentIcon: Record<string, IconName> = {
  jacuzzi: 'jacuzzi',
  sauna: 'sauna',
  hammam: 'hammam',
  douche: 'douche',
  repos: 'repos',
  massage: 'massage',
  vegetal: 'vegetal',
  eau: 'eau',
};

export const chrome = {
  skip: 'Aller au contenu',
  nav: { spaces: 'Nos destinations', infos: 'Infos pratiques', giftcards: 'Cartes cadeaux', book: 'Réserver', main: 'Navigation principale' },
  preview: 'Site en préversion : le formulaire n’envoie pas encore les demandes. Pour réserver, appelez le spa.',
  provisional: 'à confirmer',
  missing: 'information à venir',
  footer: {
    legal: 'Mentions légales',
    privacy: 'Confidentialité',
    note: 'Logotype typographique provisoire, en attendant le logo du spa.',
  },
};

/** Valeur publique d'un fait (projetée par le moteur selon sa publication). */
export function fact(config: ResolvedConfig, key: string) {
  return config.facts[key];
}

/** Libellés d'équipements d'un espace (objet clé → libellé), ou liste vide. */
export function equipment(config: ResolvedConfig, key: string): Array<{ key: string; label: string }> {
  const f = config.facts[key];
  if (!f || typeof f.value !== 'object') return [];
  return Object.entries(f.value).map(([k, label]) => ({ key: k, label }));
}

/**
 * Lien de réservation : l'outil du client s'il est confirmé (fait booking.url),
 * sinon la page de demande de disponibilité, éventuellement préremplie.
 */
export function bookingHref(config: ResolvedConfig, space?: SpaceId): string {
  const url = config.facts['booking.url']?.value;
  if (typeof url === 'string' && /^https:\/\//.test(url)) return url;
  return space ? `${routes.contact}?espace=${space}` : routes.contact;
}

/** Lien tel: au format international (numéro français). */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/\s+/g, '').replace(/^0/, '+33')}`;
}

/** Nom commercial affiché (fait brand.name, à défaut la marque du brief). */
export function brandName(config: ResolvedConfig): string {
  const v = config.facts['brand.name']?.value;
  return typeof v === 'string' ? v : config.brand;
}
