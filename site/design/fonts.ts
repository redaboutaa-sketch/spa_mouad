/**
 * Polices auto-hébergées (licence SIL OFL 1.1), sous-ensemble latin.
 *
 * - Fraunces et Parisienne : fichiers copiés dans design/fonts/ depuis les
 *   paquets @fontsource-variable/fraunces 5.3.0 et @fontsource/parisienne
 *   5.3.0 (npm pack, empreintes dans decisions/2026-12-05-polices.md), parce
 *   que package.json est un fichier géré par l'usine. Licences copiées à côté.
 * - Public Sans, Newsreader, IBM Plex Sans Condensed : paquets déjà verrouillés
 *   par l'usine (package-lock.json).
 *
 * Piste A « Carnet de voyage » : Fraunces + Parisienne (un ou deux mots) + Public Sans.
 * Piste B « Nuit tiède »       : Newsreader + Public Sans.
 * Piste C « Plan d'embarquement » : IBM Plex Sans Condensed + Public Sans.
 * Une fois la piste choisie, les familles des autres pistes sont retirées.
 */
import { fontProviders } from 'astro/config';

const LATIN: [string, ...string[]] = ['U+0000-00FF', 'U+0131', 'U+0152-0153', 'U+02BB-02BC', 'U+02C6', 'U+02DA', 'U+02DC', 'U+0304', 'U+0308', 'U+0329', 'U+2000-206F', 'U+20AC', 'U+2122', 'U+2191', 'U+2193', 'U+2212', 'U+2215', 'U+FEFF', 'U+FFFD'];
const local = (file: string) => new URL(`./fonts/${file}`, import.meta.url);

export const fonts = [
  {
    provider: fontProviders.local(),
    name: 'Fraunces',
    cssVariable: '--font-fraunces',
    fallbacks: ['Georgia', 'serif'],
    options: { variants: [{ src: [local('fraunces-latin-wght-normal.woff2')], weight: '100 900', style: 'normal', unicodeRange: [...LATIN] }] },
  },
  {
    provider: fontProviders.local(),
    name: 'Parisienne',
    cssVariable: '--font-parisienne',
    fallbacks: ['cursive'],
    options: { variants: [{ src: [local('parisienne-latin-400-normal.woff2')], weight: 400, style: 'normal', unicodeRange: [...LATIN] }] },
  },
  {
    provider: fontProviders.local(),
    name: 'Public Sans',
    cssVariable: '--font-public-sans',
    fallbacks: ['Arial', 'sans-serif'],
    options: { variants: [{ src: ['@fontsource-variable/public-sans/files/public-sans-latin-wght-normal.woff2'], weight: '100 900', style: 'normal', unicodeRange: [...LATIN] }] },
  },
  {
    provider: fontProviders.local(),
    name: 'Newsreader',
    cssVariable: '--font-newsreader',
    fallbacks: ['Georgia', 'serif'],
    options: {
      variants: [
        { src: ['@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2'], weight: '200 800', style: 'normal', unicodeRange: [...LATIN] },
        { src: ['@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2'], weight: '200 800', style: 'italic', unicodeRange: [...LATIN] },
      ],
    },
  },
  {
    provider: fontProviders.local(),
    name: 'IBM Plex Sans Condensed',
    cssVariable: '--font-plex-condensed',
    fallbacks: ['Arial Narrow', 'Arial', 'sans-serif'],
    options: {
      variants: [
        { src: ['@fontsource/ibm-plex-sans-condensed/files/ibm-plex-sans-condensed-latin-500-normal.woff2'], weight: 500, style: 'normal', unicodeRange: [...LATIN] },
        { src: ['@fontsource/ibm-plex-sans-condensed/files/ibm-plex-sans-condensed-latin-600-normal.woff2'], weight: 600, style: 'normal', unicodeRange: [...LATIN] },
      ],
    },
  },
  // Pistes D et E (refonte du 2026-12-07) : fichiers copiés depuis @fontsource 5.3.1
  // (npm pack ; empreintes dans decisions/2026-12-05-polices.md), licences à côté.
  {
    provider: fontProviders.local(),
    name: 'Gloock',
    cssVariable: '--font-gloock',
    fallbacks: ['Georgia', 'serif'],
    options: { variants: [{ src: [local('gloock-latin-400-normal.woff2')], weight: 400, style: 'normal', unicodeRange: [...LATIN] }] },
  },
  {
    provider: fontProviders.local(),
    name: 'Hanken Grotesk',
    cssVariable: '--font-hanken',
    fallbacks: ['Arial', 'sans-serif'],
    options: { variants: [{ src: [local('hanken-grotesk-latin-wght-normal.woff2')], weight: '100 900', style: 'normal', unicodeRange: [...LATIN] }] },
  },
  {
    provider: fontProviders.local(),
    name: 'Bricolage Grotesque',
    cssVariable: '--font-bricolage',
    fallbacks: ['Arial', 'sans-serif'],
    options: { variants: [{ src: [local('bricolage-grotesque-latin-wdth-normal.woff2')], weight: '200 800', style: 'normal', unicodeRange: [...LATIN] }] },
  },
];
