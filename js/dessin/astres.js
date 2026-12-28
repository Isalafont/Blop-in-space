/* Le Soleil, les planètes, la Lune, les lunes de Jupiter, la station ISS et les cailloux. */
import { TAU } from '../outils.js';
import { g } from '../ecran.js';
import { C, TRAIT, LUNES } from '../config.js';
import { S } from '../etat.js';
import { ombre, rr } from './formes.js';

export function dessinerPlanete(x, y, r, type, visage) {
  type = ((type % 10) + 10) % 10; // 0 Lune, 1 Mercure, 2 Vénus, 3 Mars, 4 Jupiter, 5 Saturne, 6 Uranus, 7 Neptune, 8 Terre, 9 ISS
  if (type === 9) { dessinerISS(x, y, r); return; }
  const base = ['#e8e4f5', '#b5a79a', '#f2d98a', '#e0633a', '#f2cf9c', '#f0d48a', '#9fe8e4', '#4f7df0', '#3f8fe8'][type];
  const marque = ['#c4bce3', '#8f8176', '#fff0c2', '#b8442a', '#d98a4e', '#d9ad55', '#c9f6f3', '#9dbbff', '#5fd38d'][type];
  const anneau = sens => {
    const sat = type === 5, inc = sat ? -.3 : 1.25, rx = r * (sat ? 1.6 : 1.45), ry = r * (sat ? .44 : .3);
    g.lineCap = 'butt';
    g.strokeStyle = sat ? '#e8c98a' : '#d9fbf8'; g.lineWidth = r * (sat ? .2 : .07);
    g.beginPath(); g.ellipse(0, 0, rx, ry, inc, sens ? 0 : Math.PI, sens ? Math.PI : TAU); g.stroke();
    if (sat) { g.strokeStyle = '#fff3df'; g.lineWidth = r * .05; g.beginPath(); g.ellipse(0, 0, rx, ry, inc, sens ? 0 : Math.PI, sens ? Math.PI : TAU); g.stroke(); }
  };
  const aAnneau = type === 5 || type === 6;
  g.save(); g.translate(x, y);
  if (aAnneau) anneau(false);
  ombre(true); g.fillStyle = base; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); ombre(false);
  g.save(); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.clip(); g.fillStyle = marque; g.strokeStyle = marque;
  const rond = ([a, b, c]) => { g.beginPath(); g.arc(a * r, b * r, c * r, 0, TAU); g.fill(); };
  const tache = ([a, b, c, d, e]) => { g.beginPath(); g.ellipse(a * r, b * r, c * r, d * r, e, 0, TAU); g.fill(); };
  const volutes = l => { g.lineWidth = r * .1; g.lineCap = 'round'; l.forEach(([a, b, c]) => { g.beginPath(); g.arc(a * r, b * r - r * .5, c * r * 1.6, .2 * Math.PI, .8 * Math.PI); g.stroke(); }); };
  if (type === 0) [[-.4, -.45, .18], [.45, -.3, .13], [.3, .5, .2], [-.55, .35, .12], [-.05, .05, .08]].forEach(rond);
  if (type === 1) [[-.3, -.5, .16], [.5, -.2, .2], [.1, .2, .1], [-.5, .3, .22], [.35, .6, .13], [-.05, -.15, .07]].forEach(rond);
  if (type === 2) volutes([[-.2, -.6, .5], [.25, -.2, .6], [-.3, .2, .55], [.2, .6, .45]]);
  if (type === 3) {
    [[-.35, -.05, .42, .2, .3], [.45, .4, .3, .15, -.4], [.3, -.42, .2, .09, .2], [-.4, .6, .22, .1, 0]].forEach(tache);
    g.fillStyle = '#fff3df'; tache([0, -.98, .55, .2, 0]); tache([0, 1.0, .4, .14, 0]);
  }
  if (type === 4) {
    for (let i = -2; i <= 2; i++) tache([0, i * .42 + .08, 1.2, .1, .06]);
    g.fillStyle = '#d9532f'; tache([.38, .29, .26, .15, .06]);
  }
  if (type === 5) { for (let i = -1; i <= 1; i++) tache([0, i * .5, 1.2, .1, -.3]); }
  if (type === 6) { g.globalAlpha = .6; tache([0, -.45, 1.2, .09, .1]); tache([0, .4, 1.2, .07, .1]); g.globalAlpha = 1; }
  if (type === 7) { volutes([[-.1, -.5, .5], [.2, .1, .6], [-.3, .6, .45]]); g.fillStyle = '#3558c9'; tache([-.4, .42, .24, .13, .2]); }
  if (type === 8) {
    const terre = pts => { g.beginPath(); g.moveTo(pts[0] * r, pts[1] * r); for (let i = 2; i < pts.length; i += 6) g.bezierCurveTo(pts[i] * r, pts[i + 1] * r, pts[i + 2] * r, pts[i + 3] * r, pts[i + 4] * r, pts[i + 5] * r); g.closePath(); g.fill(); };
    terre([.05, -.35, .3, -.45, .55, -.3, .5, -.05, .48, .1, .38, .15, .36, .3, .34, .5, .25, .7, .15, .68, .05, .66, .08, .4, 0, .25, -.1, .1, -.2, 0, -.15, -.2, -.12, -.3, -.05, -.33, .05, -.35]); // Afrique
    terre([-.05, -.6, .1, -.8, .5, -.85, .8, -.6, .9, -.5, .7, -.42, .45, -.45, .25, -.47, .05, -.48, -.05, -.6]); // Europe et Asie
    terre([-.75, -.1, -.6, -.2, -.42, -.1, -.45, .1, -.47, .3, -.6, .55, -.68, .7, -.75, .5, -.85, .2, -.75, -.1]); // Amérique du Sud
    terre([-.9, -.35, -.8, -.7, -.45, -.8, -.3, -.6, -.25, -.45, -.45, -.4, -.55, -.25, -.65, -.2, -.8, -.2, -.9, -.35]); // Amérique du Nord
    g.fillStyle = '#fff'; tache([0, -1.02, .5, .14, 0]); tache([0, 1.02, .5, .13, 0]);
    g.globalAlpha = .8; tache([.62, .22, .2, .05, .1]); tache([-.2, .5, .18, .045, -.1]); g.globalAlpha = 1;
  }
  g.fillStyle = 'rgba(8,4,30,.13)'; g.beginPath(); g.arc(r * .35, r * .3, r * 1.05, 0, TAU); g.rect(-r * 2, -r * 2, r * 4, r * 4); g.fill('evenodd');
  g.restore();
  if (aAnneau) anneau(true);
  if (visage) {
    g.fillStyle = C.nuit;
    g.beginPath(); g.arc(-r * .28, -r * .12, r * .08, 0, TAU); g.arc(r * .28, -r * .12, r * .08, 0, TAU); g.fill();
    g.strokeStyle = C.nuit; g.lineWidth = r * .07; g.lineCap = 'round';
    g.beginPath(); g.arc(0, r * .02, r * .26, .2 * Math.PI, .8 * Math.PI); g.stroke();
    g.fillStyle = 'rgba(255,90,60,.35)';
    g.beginPath(); g.arc(-r * .5, r * .12, r * .11, 0, TAU); g.arc(r * .5, r * .12, r * .11, 0, TAU); g.fill();
  }
  g.restore();
}

export function dessinerISS(x, y, r) {
  const k = r * .7; // tient dans le rayon d'une planète
  g.save(); g.translate(x, y); g.rotate(-.18 + Math.sin(S.t * .8) * .05); g.scale(k, k);
  g.lineJoin = 'round'; g.strokeStyle = TRAIT; g.lineWidth = .05;
  g.fillStyle = '#b9b2d9'; g.fillRect(-1.3, -.05, 2.6, .1); g.strokeRect(-1.3, -.05, 2.6, .1); // poutre
  [-1.22, -.84, .5, .88].forEach(px => { // panneaux solaires, par paires
    [-.92, .12].forEach(py => {
      ombre(true); g.fillStyle = '#3b6fd6'; g.fillRect(px, py, .34, .8); ombre(false);
      g.strokeStyle = '#9dbbff'; g.lineWidth = .025;
      g.beginPath(); for (let i = 1; i < 4; i++) { g.moveTo(px, py + i * .2); g.lineTo(px + .34, py + i * .2); } g.moveTo(px + .17, py); g.lineTo(px + .17, py + .8); g.stroke();
      g.strokeStyle = TRAIT; g.lineWidth = .05; g.strokeRect(px, py, .34, .8);
    });
  });
  g.fillStyle = '#fff'; g.fillRect(-.42, -.62, .16, .5); g.strokeRect(-.42, -.62, .16, .5); g.fillRect(.26, -.62, .16, .5); g.strokeRect(.26, -.62, .16, .5); // radiateurs
  g.fillStyle = '#d9d3ee'; rr(-.15, -.55, .3, 1.35, .12); g.fill(); g.stroke(); // module vertical
  ombre(true); g.fillStyle = C.creme; rr(-.5, -.22, 1.0, .44, .2); g.fill(); ombre(false); g.stroke(); // module central
  g.fillStyle = C.tomate; g.fillRect(-.5, -.03, 1.0, .06);
  g.fillStyle = C.lagon; [-.3, 0, .3].forEach(wx => { g.beginPath(); g.arc(wx, -.1, .055, 0, TAU); g.fill(); });
  g.fillStyle = C.soleil; g.beginPath(); g.arc(0, .8, .09, 0, TAU); g.fill(); g.stroke();
  g.restore();
}

export function dessinerSoleil(x, y, r, visage) {
  g.save(); g.translate(x, y);
  g.fillStyle = '#ff9a2e';
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU + S.t * .25, l = r * (1.32 + (i % 2) * .12);
    g.beginPath(); g.moveTo(Math.cos(a - .14) * r * .95, Math.sin(a - .14) * r * .95);
    g.lineTo(Math.cos(a) * l, Math.sin(a) * l); g.lineTo(Math.cos(a + .14) * r * .95, Math.sin(a + .14) * r * .95); g.closePath(); g.fill();
  }
  ombre(true); g.fillStyle = '#ffb62e'; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); ombre(false);
  g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(-r * .12, -r * .12, r * .72, 0, TAU); g.fill();
  if (visage) {
    g.fillStyle = '#a2560a'; g.beginPath(); g.arc(-r * .28, -r * .12, r * .08, 0, TAU); g.arc(r * .28, -r * .12, r * .08, 0, TAU); g.fill();
    g.strokeStyle = '#a2560a'; g.lineWidth = r * .07; g.lineCap = 'round'; g.beginPath(); g.arc(0, r * .02, r * .26, .2 * Math.PI, .8 * Math.PI); g.stroke();
  }
  g.restore();
}

export function dessinerLunes(x, y, r, devant) {
  LUNES.forEach(([c, k, d], i) => {
    const a = S.t * (1.5 - i * .27) + i * 1.7, sy = Math.sin(a);
    if ((sy >= 0) !== devant) return;
    g.fillStyle = c; g.strokeStyle = TRAIT; g.lineWidth = Math.max(1, r * .02);
    g.beginPath(); g.arc(x + Math.cos(a) * d * r, y + sy * d * r * .28 + r * .1, k * r, 0, TAU); g.fill(); g.stroke();
  });
}

export function dessinerCaillou(c) {
  g.save(); g.translate(c.x, c.y); g.rotate(c.rot);
  g.beginPath(); c.forme.forEach((k, i) => { const a = i / c.forme.length * TAU; g.lineTo(Math.cos(a) * c.r * k, Math.sin(a) * c.r * k); }); g.closePath();
  ombre(true); g.fillStyle = '#8f86bd'; g.fill(); ombre(false);
  g.fillStyle = '#7469a6';
  g.beginPath(); g.arc(-c.r * .25, -c.r * .2, c.r * .2, 0, TAU); g.arc(c.r * .3, c.r * .25, c.r * .14, 0, TAU); g.fill();
  g.restore();
}
