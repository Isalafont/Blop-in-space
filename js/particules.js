/* Étincelles, poussière et feux d'artifice. */
import { TAU, rnd } from './outils.js';
import { u, calme } from './ecran.js';
import { parts } from './etat.js';

export function part(x, y, vx, vy, vie, c, s, forme = 0, grav = 0) {
  if (parts.length > 420) parts.shift();
  parts.push({ x, y, vx, vy, vie, max:vie, c, s, forme, grav, r:rnd(0, TAU) });
}

export function gerbe(x, y, n, couleurs, force = 1) {
  n = calme ? Math.ceil(n * .4) : n;
  for (let i = 0; i < n; i++) {
    const a = rnd(0, TAU), v = rnd(60, 260) * u * force;
    part(x, y, Math.cos(a) * v, Math.sin(a) * v, rnd(.5, 1.1), couleurs[i % couleurs.length], rnd(3, 7) * u, i % 3 === 0 ? 1 : 0, 180 * u);
  }
}
