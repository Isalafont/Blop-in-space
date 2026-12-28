/* Les petits astronautes et les trois espèces de sélénites. */
import { TAU } from '../outils.js';
import { g } from '../ecran.js';
import { C, TRAIT, BLOPS } from '../config.js';
import { S } from '../etat.js';
import { ombre, rr, oeil } from './formes.js';

export function dessinerAstronaute(x, y, s, rot, p = 0) {
  const salut = Math.sin(S.t * 8 + p) * 5;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  g.lineJoin = 'round'; g.lineCap = 'round';
  // sac à dos et antenne
  g.fillStyle = '#b9b2d9'; g.strokeStyle = TRAIT; g.lineWidth = 2;
  rr(-18, -6, 36, 30, 8); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(10, -32); g.lineTo(16, -43); g.stroke();
  g.fillStyle = C.tomate; g.beginPath(); g.arc(16, -44, 3, 0, TAU); g.fill(); g.stroke();
  // bras : contour puis blanc, gants rouges
  const bras = [[-11, 6, -23, 17], [11, 6, 24, -9 + salut]];
  g.strokeStyle = TRAIT; g.lineWidth = 12; g.beginPath(); bras.forEach(([a, b, c, d]) => { g.moveTo(a, b); g.lineTo(c, d); }); g.stroke();
  g.strokeStyle = C.creme; g.lineWidth = 8; g.beginPath(); bras.forEach(([a, b, c, d]) => { g.moveTo(a, b); g.lineTo(c, d); }); g.stroke();
  g.fillStyle = C.tomate; g.strokeStyle = TRAIT; g.lineWidth = 2;
  bras.forEach(([, , c, d]) => { g.beginPath(); g.arc(c, d, 5.5, 0, TAU); g.fill(); g.stroke(); });
  // jambes et bottes
  g.fillStyle = C.creme; rr(-12, 19, 11, 17, 5); g.fill(); g.stroke(); rr(1, 19, 11, 17, 5); g.fill(); g.stroke();
  g.fillStyle = '#8f86bd'; rr(-15, 31, 15, 9, 4.5); g.fill(); g.stroke(); rr(0, 31, 15, 9, 4.5); g.fill(); g.stroke();
  // buste
  ombre(true); g.fillStyle = C.creme; rr(-13, -3, 26, 27, 9); g.fill(); ombre(false); g.stroke();
  g.fillStyle = '#d9d3ee'; rr(-8, 6, 16, 10, 3); g.fill(); g.stroke();
  [[-4, C.tomate], [0, C.soleil], [4, C.lagon]].forEach(([dx, c]) => { g.fillStyle = c; g.beginPath(); g.arc(dx, 11, 1.7, 0, TAU); g.fill(); });
  g.strokeStyle = C.tomate; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-12, 20); g.lineTo(12, 20); g.stroke();
  // casque
  g.strokeStyle = TRAIT; g.lineWidth = 2;
  g.fillStyle = '#b9b2d9'; rr(-21, -23, 6, 10, 2.5); g.fill(); g.stroke(); rr(15, -23, 6, 10, 2.5); g.fill(); g.stroke();
  ombre(true); g.fillStyle = C.creme; g.beginPath(); g.arc(0, -18, 17.5, 0, TAU); g.fill(); ombre(false); g.stroke();
  // visière et frimousse
  const vis = g.createLinearGradient(0, -29, 0, -6); vis.addColorStop(0, '#3a4fb0'); vis.addColorStop(1, '#231650');
  g.fillStyle = vis; g.strokeStyle = C.soleil; g.lineWidth = 2.2;
  g.beginPath(); g.ellipse(0, -17, 12.5, 10.5, 0, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = C.creme; g.beginPath(); g.ellipse(-4.4, -17, 2, 2.7, 0, 0, TAU); g.ellipse(4.4, -17, 2, 2.7, 0, 0, TAU); g.fill();
  g.strokeStyle = C.creme; g.lineWidth = 1.6; g.beginPath(); g.arc(0, -14.5, 4, .18 * Math.PI, .82 * Math.PI); g.stroke();
  g.fillStyle = 'rgba(255,90,60,.55)'; g.beginPath(); g.arc(-8, -13.5, 1.8, 0, TAU); g.arc(8, -13.5, 1.8, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(-9, -22); g.lineTo(-5.5, -25.5); g.stroke();
  g.restore();
}

export function dessinerBlop(x, y, r, ci, p = 0, esp = 0) {
  const [c, f] = BLOPS[((ci % BLOPS.length) + BLOPS.length) % BLOPS.length];
  const q = Math.sin(S.t * 5 + p) * .06, w = Math.sin(S.t * 6 + p);
  esp = ((esp % 3) + 3) % 3;
  g.save(); g.translate(x, y); g.scale(1 + q, 1 - q);
  g.lineCap = 'round'; g.lineJoin = 'round';
  const contour = () => { ombre(true); g.fillStyle = c; g.fill(); ombre(false); g.strokeStyle = f; g.lineWidth = r * .1; g.stroke(); };
  const reflet = (a, b) => { g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.ellipse(a * r, b * r, r * .26, r * .14, -.6, 0, TAU); g.fill(); };
  if (esp === 0) { // goutte cyclope, mèche en boucle, petits bras
    g.strokeStyle = f; g.lineWidth = r * .2;
    g.beginPath(); g.moveTo(-.9 * r, .25 * r); g.lineTo(-1.35 * r, (-.05 + w * .15) * r); g.moveTo(.9 * r, .25 * r); g.lineTo(1.35 * r, (-.05 - w * .15) * r); g.stroke();
    g.fillStyle = f; g.beginPath(); g.ellipse(-.42 * r, 1.08 * r, .32 * r, .16 * r, 0, 0, TAU); g.ellipse(.42 * r, 1.08 * r, .32 * r, .16 * r, 0, 0, TAU); g.fill();
    g.beginPath(); g.moveTo(0, -1.35 * r);
    g.bezierCurveTo(.25 * r, -1.0 * r, r, -.6 * r, r, .15 * r); g.bezierCurveTo(r, .8 * r, .55 * r, 1.05 * r, 0, 1.05 * r);
    g.bezierCurveTo(-.55 * r, 1.05 * r, -r, .8 * r, -r, .15 * r); g.bezierCurveTo(-r, -.6 * r, -.25 * r, -1.0 * r, 0, -1.35 * r); g.closePath(); contour();
    g.strokeStyle = f; g.lineWidth = r * .1; g.beginPath(); g.moveTo(0, -1.35 * r); g.quadraticCurveTo(.3 * r, -1.75 * r, (.5 + w * .08) * r, -1.45 * r); g.stroke();
    g.fillStyle = C.soleil; g.beginPath(); g.arc((.5 + w * .08) * r, -1.45 * r, .13 * r, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.ellipse(0, .62 * r, .55 * r, .3 * r, 0, 0, TAU); g.fill();
    g.fillStyle = f; [[-.62, -.3, .09], [-.5, -.58, .06], [.66, .5, .07]].forEach(([a, b, k]) => { g.beginPath(); g.arc(a * r, b * r, k * r, 0, TAU); g.fill(); });
    oeil(0, -.22 * r, .44 * r, C.lagon);
    g.strokeStyle = TRAIT; g.lineWidth = r * .09; g.beginPath(); g.arc(0, .38 * r, .24 * r, .15 * Math.PI, .85 * Math.PI); g.stroke();
    g.fillStyle = '#fff'; g.fillRect(-.07 * r, .58 * r, .14 * r, .13 * r);
    reflet(-.5, -.75);
  } else if (esp === 1) { // pieuvre à yeux-tiges
    g.strokeStyle = c; g.lineWidth = r * .3;
    [-1.5, -.5, .5, 1.5].forEach(k => { g.beginPath(); g.moveTo(k * .42 * r, .45 * r); g.quadraticCurveTo(k * .5 * r, .9 * r, (k * .55 + Math.sin(S.t * 5 + p + k) * .18) * r, 1.25 * r); g.stroke(); });
    g.strokeStyle = f; g.lineWidth = r * .16;
    [-1, 1].forEach(k => { g.beginPath(); g.moveTo(k * .4 * r, -.5 * r); g.lineTo(k * (.62 + w * .05) * r, -1.2 * r); g.stroke(); });
    g.beginPath(); g.moveTo(-r, .5 * r); g.bezierCurveTo(-1.15 * r, -1.0 * r, 1.15 * r, -1.0 * r, r, .5 * r); g.quadraticCurveTo(0, .78 * r, -r, .5 * r); g.closePath(); contour();
    g.fillStyle = 'rgba(255,255,255,.32)'; [[-.55, -.25, .13], [-.3, -.5, .08], [.6, -.2, .1]].forEach(([a, b, k]) => { g.beginPath(); g.arc(a * r, b * r, k * r, 0, TAU); g.fill(); });
    [-1, 1].forEach(k => oeil(k * (.62 + w * .05) * r, -1.25 * r, .27 * r, null));
    g.fillStyle = TRAIT; g.beginPath(); g.arc(0, .08 * r, .3 * r, 0, Math.PI); g.closePath(); g.fill();
    g.fillStyle = C.tomate; g.beginPath(); g.ellipse(0, .3 * r, .15 * r, .09 * r, 0, 0, TAU); g.fill();
    g.fillStyle = 'rgba(255,90,60,.4)'; g.beginPath(); g.arc(-.58 * r, .12 * r, .13 * r, 0, TAU); g.arc(.58 * r, .12 * r, .13 * r, 0, TAU); g.fill();
  } else { // poire à trois yeux et longues antennes lumineuses
    g.strokeStyle = f; g.lineWidth = r * .13;
    [-1, 1].forEach(k => {
      const ax = k * 1.2 * r, ay = (-1.05 + k * w * .12) * r;
      g.beginPath(); g.moveTo(k * .3 * r, -.8 * r); g.quadraticCurveTo(k * .9 * r, -1.7 * r, ax, ay); g.stroke();
      g.fillStyle = C.soleil; g.beginPath(); g.arc(ax, ay, .18 * r, 0, TAU); g.fill(); g.stroke();
    });
    g.lineWidth = r * .2; g.beginPath(); g.moveTo(-.85 * r, .35 * r); g.lineTo(-1.25 * r, (.6 + w * .1) * r); g.moveTo(.85 * r, .35 * r); g.lineTo(1.25 * r, (.6 - w * .1) * r); g.stroke();
    g.fillStyle = f; g.beginPath(); g.ellipse(-.4 * r, 1.12 * r, .3 * r, .15 * r, 0, 0, TAU); g.ellipse(.4 * r, 1.12 * r, .3 * r, .15 * r, 0, 0, TAU); g.fill();
    g.beginPath(); g.moveTo(0, -.95 * r);
    g.bezierCurveTo(.6 * r, -.95 * r, .62 * r, -.2 * r, .9 * r, .3 * r); g.bezierCurveTo(1.2 * r, .95 * r, .5 * r, 1.1 * r, 0, 1.1 * r);
    g.bezierCurveTo(-.5 * r, 1.1 * r, -1.2 * r, .95 * r, -.9 * r, .3 * r); g.bezierCurveTo(-.62 * r, -.2 * r, -.6 * r, -.95 * r, 0, -.95 * r); g.closePath(); contour();
    g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.ellipse(0, .62 * r, .58 * r, .36 * r, 0, 0, TAU); g.fill();
    g.strokeStyle = f; g.lineWidth = r * .06; [.5, .66, .82].forEach(b => { g.beginPath(); g.moveTo(-.3 * r, b * r); g.quadraticCurveTo(0, (b + .08) * r, .3 * r, b * r); g.stroke(); });
    oeil(-.38 * r, -.3 * r, .17 * r, null); oeil(.38 * r, -.3 * r, .17 * r, null); oeil(0, -.48 * r, .23 * r, C.tomate);
    g.strokeStyle = TRAIT; g.lineWidth = r * .08; g.beginPath(); g.arc(-.1 * r, .08 * r, .1 * r, .1 * Math.PI, .9 * Math.PI); g.arc(.1 * r, .08 * r, .1 * r, .1 * Math.PI, .9 * Math.PI); g.stroke();
    reflet(-.3, -.75);
  }
  g.restore();
}
