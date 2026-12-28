/* Briques de dessin partagées : ombre portée façon papier découpé, étoile, rectangle arrondi, œil. */
import { TAU } from '../outils.js';
import { g, u, dpr } from '../ecran.js';
import { C, TRAIT } from '../config.js';

export function ombre(on) {
  g.shadowColor = on ? 'rgba(8,4,30,.45)' : 'transparent';
  g.shadowOffsetY = on ? 4 * u * dpr : 0; g.shadowOffsetX = 0; g.shadowBlur = 0;
}

export function tracerEtoile(R, r) {
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R;
    g.lineTo(Math.cos(a) * q, Math.sin(a) * q);
  }
  g.closePath();
}

export function dessinerEtoile(x, y, R, rot, visage, pleine = true) {
  g.save(); g.translate(x, y); g.rotate(rot);
  g.lineJoin = 'round';
  tracerEtoile(R, R * .52);
  if (pleine) {
    ombre(true); g.fillStyle = C.soleil; g.fill(); ombre(false);
    g.lineWidth = R * .17; g.strokeStyle = C.or; g.stroke();
  } else { g.fillStyle = 'rgba(255,243,223,.2)'; g.fill(); }
  if (visage) {
    g.fillStyle = '#7a4a00';
    g.beginPath(); g.arc(-R * .2, -R * .05, R * .075, 0, TAU); g.arc(R * .2, -R * .05, R * .075, 0, TAU); g.fill();
    g.lineWidth = R * .08; g.lineCap = 'round'; g.strokeStyle = '#7a4a00';
    g.beginPath(); g.arc(0, R * .08, R * .2, .15 * Math.PI, .85 * Math.PI); g.stroke();
  }
  g.restore();
}

export function rr(x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}

export function oeil(x, y, r, iris) {
  g.fillStyle = '#fff'; g.strokeStyle = TRAIT; g.lineWidth = r * .14;
  g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.stroke();
  if (iris) { g.fillStyle = iris; g.beginPath(); g.arc(x, y + r * .08, r * .62, 0, TAU); g.fill(); }
  g.fillStyle = TRAIT; g.beginPath(); g.arc(x, y + r * .1, r * (iris ? .36 : .5), 0, TAU); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(x - r * .22, y - r * .2, r * .17, 0, TAU); g.fill();
}
