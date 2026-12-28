/* Où poser les éléments fixes du jeu : la rangée de dix étoiles et les médailles d'étapes. */
import { W, H, u } from './ecran.js';
import { N } from './config.js';

export const yCases = () => 12 + 70 * u;
export const pasMedaille = () => Math.min(34 * u, (W - 24) / N);
export const rMedaille = () => Math.min(13 * u, pasMedaille() * .4);
export const posMedaille = i => ({ x: W / 2 + (i - (N - 1) / 2) * pasMedaille(), y: H - 30 * u });

/* La planète fêtée : sous la rangée d'étoiles, quel que soit l'écran. Son nom s'affiche juste en dessous. */
export function placeFete() {
  const hNom = Math.max(40, Math.min(110, Math.min(W, H) * .13));         // hauteur du nom, comme --titre-planete
  const place = (H - yCases() - 38 * u - hNom - 70 * u) / 2;                // ce qui reste entre les étoiles et les médailles
  const R = Math.min(Math.min(W, H) * .24, place);
  return { R, cx: W / 2, cy: Math.max(H * .36, yCases() + R + 24 * u) };
}
export const yNomFete = () => { const { R, cy } = placeFete(); return cy + R + 14 * u; };
