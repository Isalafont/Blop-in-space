/* Point d'entrée : branche les gestes du joueur et fait tourner la boucle du jeu. */
import { clamp } from './outils.js';
import { cv, g, W, H, u, taille } from './ecran.js';
import { S, J, fusee, etoiles, amis } from './etat.js';
import { audio, basculerSon, sonActif } from './son.js';
import { ombre } from './dessin/formes.js';
import { el, majScore, mesurerFin, refleterSon, initialiserPrenom } from './interface.js';
import { avancer, demarrer, rejouer, viser, gagner } from './regles.js';
import { dessiner } from './rendu.js';

function ajuster() {
  taille();
  if (!fusee.x) { fusee.x = fusee.tx = W / 2; fusee.y = fusee.ty = H * .78; }
  if (S.mode === 'fin') mesurerFin();
}

/* ---------- boutons ---------- */
el.jouer.addEventListener('click', e => { e.stopPropagation(); demarrer(); });
// Un tout-petit tape n'importe où : tout l'écran d'accueil lance le jeu, sauf le champ du prénom.
el.accueil.addEventListener('click', e => { if (!e.target.closest('.champ')) demarrer(); });
el.prenom.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); demarrer(); } });
el.rejouer.addEventListener('click', rejouer);
el.son.addEventListener('click', e => { e.stopPropagation(); refleterSon(basculerSon()); });

/* ---------- le doigt (ou la souris, ou les flèches du clavier) ---------- */
cv.addEventListener('pointerdown', e => { audio(); if (S.mode === 'jeu') { J.touche = true; viser(e); } });
cv.addEventListener('pointermove', e => {
  if (S.mode === 'jeu' && (e.pointerType !== 'mouse' || e.buttons || J.touche)) { J.touche = true; viser(e); }
});
cv.addEventListener('pointerup', audio);
addEventListener('keydown', e => {
  const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (!d || S.mode !== 'jeu') return;
  e.preventDefault(); J.touche = true;
  fusee.tx = clamp(fusee.tx + d[0] * 60 * u, 26 * u, W - 26 * u);
  fusee.ty = clamp(fusee.ty + d[1] * 60 * u, 54 * u, H - 44 * u);
});

/* ---------- pas de menu, de zoom ni de défilement par accident ---------- */
['contextmenu', 'gesturestart', 'dblclick'].forEach(n => document.addEventListener(n, e => e.preventDefault()));
document.addEventListener('touchmove', e => e.preventDefault(), { passive: false });
addEventListener('resize', ajuster);

/* ---------- boucle ---------- */
let avant = 0;
function boucle(maintenant) {
  const dt = Math.min(.034, (maintenant - avant) / 1000 || 0); avant = maintenant;
  if (!document.hidden) {
    try { avancer(dt); dessiner(); }
    catch (err) { // une erreur ne doit jamais figer le jeu : on la signale et on repart à l'image suivante
      console.error(err); ombre(false); g.globalAlpha = 1; g.setLineDash([]);
    }
  }
  requestAnimationFrame(boucle);
}

ajuster();
initialiserPrenom();
majScore(false);
refleterSon(sonActif());
requestAnimationFrame(boucle);

/* Avec ?debug dans l'adresse, l'état du jeu est accessible depuis la console (window.jeu) :
   pratique pour sauter à une étape ou préparer des captures d'écran. */
if (new URLSearchParams(location.search).has('debug')) window.jeu = { S, J, fusee, etoiles, amis, gagner };
