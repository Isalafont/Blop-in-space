/* Tout ce qui change pendant une partie. Aucun module ne garde d'état de jeu ailleurs. */
import { TAU, rnd } from './outils.js';

/* La partie : écran en cours, étoiles, étapes franchies, horloge. */
export const S = { mode: 'accueil', total: 0, slots: 0, planets: 0, t: 0 };

/* La fusée : position, cible (le doigt), inclinaison, tremblement après un choc. */
export const fusee = { x: 0, y: 0, tx: 0, ty: 0, tilt: 0, wob: 0 };

/* Ce qui bouge à l'écran. */
export const etoiles = [], cailloux = [], amis = [], parts = [];

/* Le décor de fond, tiré au hasard une fois pour toutes. */
export const fond = [], decor = [];
for (let i = 0; i < 80; i++) fond.push({ x: Math.random(), y: Math.random(), z: rnd(.25, 1), p: rnd(0, TAU) });
[['#f78fb3', .16], ['#35c9c0', .12], ['#ffd23f', .1]].forEach(([c, a], i) =>
  decor.push({ x: rnd(.1, .9), y: i / 3 + rnd(0, .2), r: rnd(50, 110), c, a }));

/* Minuteries et drapeaux. */
export const J = {
  touche: false,     // le joueur a-t-il déjà posé le doigt ? sinon la fusée fait la démonstration
  fete: null,        // la fête d'arrivée en cours : { t, type, tFeu }
  feteDue: false,    // une fête est gagnée, à lancer en fin d'image
  finale: 0,         // secondes restantes du bouquet final
  comete: null,
  tEtoile: 0, tCaillou: 3, tComete: 9, tAmi: 2.5, tTrainee: 0, tFin: 0,
  finY: 0,           // hauteur où dessiner le système solaire sur l'écran de fin
  soleilR: 60,       // taille actuelle du Soleil
  prenom: '',
};
