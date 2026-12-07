/**
 * Polices auto-hébergées (licence SIL OFL 1.1), sous-ensemble latin — piste D
 * « Nuit de hammam » (choisie le 2026-12-07) : Gloock (titres) + Hanken
 * Grotesk (texte). Fichiers copiés dans design/fonts/ depuis @fontsource 5.3.1
 * (npm pack ; empreintes dans decisions/2026-12-05-polices.md), parce que
 * package.json est un fichier géré par l'usine. Licences copiées à côté.
 */
import { fontProviders } from 'astro/config';
const LATIN: [string, ...string[]] = ['U+0000-00FF', 'U+0131', 'U+0152-0153', 'U+02BB-02BC', 'U+02C6', 'U+02DA', 'U+02DC', 'U+0304', 'U+0308', 'U+0329', 'U+2000-206F', 'U+20AC', 'U+2122', 'U+2191', 'U+2193', 'U+2212', 'U+2215', 'U+FEFF', 'U+FFFD'];
const local = (file: string) => new URL(`./fonts/${file}`, import.meta.url);

export const fonts = [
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
];
