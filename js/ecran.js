/* Le canvas, sa taille et l'échelle du jeu. Les autres modules lisent W, H et u, toujours à jour. */
export const cv = document.getElementById('jeu');
export const g = cv.getContext('2d');
export const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

export let W = 0, H = 0;   // taille de l'écran en pixels CSS
export let u = 1;          // unité du jeu : 1 sur téléphone, jusqu'à 2,2 sur tablette
export let dpr = 1;        // densité de pixels, plafonnée à 2 pour rester fluide

export function taille() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  u = Math.max(1, Math.min(2.2, Math.min(W, H) / 390));
  document.documentElement.style.setProperty('--u', u.toFixed(3)); // la page suit la même échelle
}
