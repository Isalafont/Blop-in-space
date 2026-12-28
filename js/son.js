/* Les sons, fabriqués à la volée avec Web Audio : aucun fichier audio à charger. */
import { clamp } from './outils.js';
import { GAMME } from './config.js';

const CLE = 'blop-son';
let ac = null, sortie = null, muet = false;
try { muet = localStorage.getItem(CLE) === '0'; } catch (e) {}

export const sonActif = () => !muet;

/* À appeler depuis un geste du joueur : les navigateurs n'autorisent le son qu'à ce moment-là. */
export function audio() {
  if (ac) { if (ac.state === 'suspended') ac.resume().catch(() => {}); return; }
  try {
    const A = window.AudioContext || window.webkitAudioContext;
    ac = new A(); sortie = ac.createGain(); sortie.gain.value = muet ? 0 : .6;
    const doux = ac.createBiquadFilter(); doux.type = 'lowpass'; doux.frequency.value = 2400; doux.Q.value = .3;
    sortie.connect(doux); doux.connect(ac.destination);
  } catch (e) { ac = null; }
}

/* Une note douce : onde sinusoïdale, attaque adoucie, glissé facultatif vers une autre hauteur. */
function note(f, d = .18, type = 'sine', vol = .3, quand = 0, vers = 0) {
  if (!ac || muet) return;
  const t = ac.currentTime + quand, o = ac.createOscillator(), a = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t);
  if (vers) o.frequency.exponentialRampToValueAtTime(vers, t + d);
  a.gain.setValueAtTime(.0001, t);
  a.gain.exponentialRampToValueAtTime(vol, t + Math.min(.035, d * .3));
  a.gain.exponentialRampToValueAtTime(.0001, t + d);
  o.connect(a); a.connect(sortie); o.start(t); o.stop(t + d + .03);
}

export const ding = (i, quand = 0) => { note(GAMME[clamp(i, 0, 9)], .34, 'sine', .36, quand); note(GAMME[clamp(i, 0, 9)] * 2, .18, 'sine', .05, quand); };
export const boing = () => note(220, .28, 'sine', .35, 0, 90);
export const blop = () => { note(170, .1, 'sine', .4, 0, 560); note(420, .12, 'sine', .3, .11, 760); };
export const youpi = () => { note(440, .18, 'sine', .28, 0, 660); note(660, .34, 'sine', .28, .16, 880); };
export const scintiller = () => note(GAMME[Math.floor(4 + Math.random() * 6)], .2, 'sine', .1);
export const siffler = () => note(587.33, .6, 'sine', .16, 0, 880);
export function fanfare(grand) {
  [392, 523.25, 659.25, 783.99].forEach((f, i) => note(f, .36, 'sine', .34, i * .13));
  [261.63, 392, 523.25, 659.25].forEach(f => note(f, grand ? 1.5 : 1, 'sine', .17, .58));
  if (grand) [659.25, 783.99, 880, 1046.5].forEach((f, i) => note(f, .3, 'sine', .22, 1.15 + i * .11));
}

/* Coupe ou remet le son. Renvoie le nouvel état : true si le son est actif. */
export function basculerSon() {
  audio();
  muet = !muet;
  if (sortie) sortie.gain.value = muet ? 0 : .6;
  try { localStorage.setItem(CLE, muet ? '0' : '1'); } catch (e) {}
  if (!muet) ding(4);
  return !muet;
}
