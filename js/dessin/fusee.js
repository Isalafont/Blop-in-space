/* La fusée du joueur. */
import { TAU } from '../outils.js';
import { g } from '../ecran.js';
import { C } from '../config.js';
import { S } from '../etat.js';
import { ombre } from './formes.js';

function corpsFusee() {
  g.beginPath(); g.moveTo(0, -40);
  g.bezierCurveTo(22, -22, 20, 18, 13, 30); g.lineTo(-13, 30);
  g.bezierCurveTo(-20, 18, -22, -22, 0, -40); g.closePath();
}
export function dessinerFusee(x, y, rot, s) {
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s, s);
  const f = 20 + Math.sin(S.t * 34) * 5 + Math.sin(S.t * 21) * 3;
  g.fillStyle = C.tomate; g.beginPath(); g.moveTo(-10, 28); g.quadraticCurveTo(0, 34 + f * 1.5, 10, 28); g.fill();
  g.fillStyle = C.soleil; g.beginPath(); g.moveTo(-6, 28); g.quadraticCurveTo(0, 30 + f * .9, 6, 28); g.fill();
  ombre(true); g.fillStyle = C.tomate;
  g.beginPath(); g.moveTo(-13, 6); g.lineTo(-29, 34); g.lineTo(-11, 27); g.closePath(); g.fill();
  g.beginPath(); g.moveTo(13, 6); g.lineTo(29, 34); g.lineTo(11, 27); g.closePath(); g.fill();
  corpsFusee(); g.fillStyle = C.creme; g.fill(); ombre(false);
  g.save(); corpsFusee(); g.clip();
  g.fillStyle = C.tomate; g.fillRect(-30, -45, 60, 26); g.fillRect(-30, 22, 60, 12);
  g.restore();
  g.fillStyle = C.lagon; g.strokeStyle = C.nuit; g.lineWidth = 3;
  g.beginPath(); g.arc(0, -1, 8.5, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = 'rgba(255,255,255,.75)'; g.beginPath(); g.arc(-2.6, -3.8, 2.4, 0, TAU); g.fill();
  g.restore();
}
