/**
 * Polices auto-hébergées (licence SIL OFL 1.1), sous-ensemble latin — refonte
 * « ivoire et bronze » (maquette du propriétaire, 2026-12-08) : Playfair
 * Display (titres) + DM Sans (texte). Fichiers copiés dans design/fonts/
 * depuis @fontsource-variable 5.3.1 (npm pack ; empreintes dans
 * decisions/2026-12-05-polices.md), parce que package.json est un fichier géré
 * par l'usine. Licences copiées à côté.
 */
import { fontProviders } from 'astro/config';
const LATIN: [string, ...string[]] = ['U+0000-00FF', 'U+0131', 'U+0152-0153', 'U+02BB-02BC', 'U+02C6', 'U+02DA', 'U+02DC', 'U+0304', 'U+0308', 'U+0329', 'U+2000-206F', 'U+20AC', 'U+2122', 'U+2191', 'U+2193', 'U+2212', 'U+2215', 'U+FEFF', 'U+FFFD'];
const local = (file: string) => new URL(`./fonts/${file}`, import.meta.url);

export const fonts = [
  {
    provider: fontProviders.local(),
    name: 'Playfair Display',
    cssVariable: '--font-playfair',
    fallbacks: ['Georgia', 'serif'],
    options: { variants: [{ src: [local('playfair-display-latin-wght-normal.woff2')], weight: '400 900', style: 'normal', unicodeRange: [...LATIN] }] },
  },
  {
    provider: fontProviders.local(),
    name: 'DM Sans',
    cssVariable: '--font-dmsans',
    fallbacks: ['Arial', 'sans-serif'],
    options: { variants: [{ src: [local('dm-sans-latin-wght-normal.woff2')], weight: '100 1000', style: 'normal', unicodeRange: [...LATIN] }] },
  },
];
