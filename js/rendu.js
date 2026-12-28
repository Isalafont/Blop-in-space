/* Dessine une image du jeu, du fond vers l'avant. Ne modifie jamais l'état. */
import { TAU, clamp } from './outils.js';
import { g, W, H, u, dpr, calme } from './ecran.js';
import { C, FETE, ORDRE, N } from './config.js';
import { S, J, fusee, etoiles, cailloux, amis, parts, fond, decor } from './etat.js';
import { posMedaille, rMedaille, yCases, placeFete } from './disposition.js';
import { ombre, tracerEtoile, dessinerEtoile } from './dessin/formes.js';
import { dessinerFusee } from './dessin/fusee.js';
import { dessinerPlanete, dessinerSoleil, dessinerLunes, dessinerCaillou } from './dessin/astres.js';
import { dessinerAstronaute, dessinerBlop } from './dessin/personnages.js';

export function dessiner() {
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, W, H);
  ombre(false);

  // lointain
  decor.forEach(d => {
    const y = ((d.y + S.t * .012) % 1.4 - .2) * H;
    g.globalAlpha = d.a; g.fillStyle = d.c; g.beginPath(); g.arc(d.x * W, y, d.r * u, 0, TAU); g.fill();
  });
  g.fillStyle = C.creme;
  fond.forEach(f => {
    const y = ((f.y + S.t * .03 * f.z) % 1) * H;
    g.globalAlpha = .25 + .55 * f.z * (calme ? 1 : .6 + .4 * Math.sin(S.t * 2 + f.p));
    g.beginPath(); g.arc(f.x * W, y, f.z * 1.9 * u, 0, TAU); g.fill();
  });
  g.globalAlpha = 1;

  if (S.mode === 'jeu') dessinerSoleil(0, H * .42, J.soleilR * u, false);

  // planète de la fête
  if (J.fete) {
    const { R, cx, cy } = placeFete(), t = J.fete.t;
    let x = cx, y = cy, r = R;
    if (t < .8) { const q = t / .8, o = 1 + 2.4 * Math.pow(q - 1, 3) + 1.4 * Math.pow(q - 1, 2); y = -R + (cy + R) * o; }
    else if (t < 3.2) { y = cy + Math.sin((t - .8) * 3) * 8 * u; }
    else { const q = Math.min(1, (t - 3.2) / 1), e = q * q * (3 - 2 * q), m = posMedaille(S.planets % N); x = cx + (m.x - cx) * e; y = cy + (m.y - cy) * e; r = R + (rMedaille() - R) * e; }
    if (J.fete.type === 4) dessinerLunes(x, y, r, false);
    dessinerPlanete(x, y, r, J.fete.type, r > 30 * u);
    if (J.fete.type === 4) dessinerLunes(x, y, r, true);
    if (t >= .8 && t < 3.2) { // les habitants sortent dire bonjour
      const q = Math.min(1, (t - .8) / .3), b = r * .24 * q;
      dessinerBlop(x - r * 1.12, y + r * .5 - Math.abs(Math.sin(S.t * 6)) * 10 * u, b, J.fete.type, 0, J.fete.type);
      dessinerBlop(x + r * 1.15, y + r * .3 - Math.abs(Math.sin(S.t * 6 + 1.5)) * 10 * u, b * .85, J.fete.type + 2, 2, J.fete.type + 1);
      if (J.fete.type === 9) { // deux astronautes en sortie dans l'espace
        const sa = r / 70 * q;
        dessinerAstronaute(x - r * .35, y - r * 1.2 + Math.sin(S.t * 2) * 6 * u, sa, Math.sin(S.t * 1.3) * .3, 0);
        dessinerAstronaute(x + r * .75, y + r * 1.0 + Math.sin(S.t * 2 + 2) * 6 * u, sa * .9, -.4 + Math.sin(S.t * 1.1) * .3, 2);
      }
      if (J.fete.type === 0) {
        const s = r / 66 * q;
        g.strokeStyle = C.creme; g.lineWidth = 3 * u; g.lineCap = 'round';
        g.beginPath(); g.moveTo(x + r * .42, y - r * .88); g.lineTo(x + r * .42, y - r * 1.6); g.stroke();
        g.fillStyle = C.tomate; g.beginPath(); g.moveTo(x + r * .42, y - r * 1.6); g.lineTo(x + r * .86, y - r * 1.46); g.lineTo(x + r * .42, y - r * 1.3); g.closePath(); g.fill();
        dessinerAstronaute(x - r * .08, y - r * .97 - 38 * s, s, Math.sin(S.t * 3) * .08, 0);
      }
    }
  }

  if (S.mode === 'accueil') {
    dessinerAstronaute(W * .17, H * .8 + Math.sin(S.t * 1.7) * 8 * u, 1.1 * u, Math.sin(S.t * .9) * .25, 0);
    dessinerBlop(W * (W > H * 1.2 ? .62 : .83), H * .88 + Math.sin(S.t * 2.1) * 5 * u, 22 * u, 0, 1, 2);
  }
  const dessinerLaFusee = () => dessinerFusee(fusee.x, fusee.y, fusee.tilt + Math.sin(S.t * 32) * .28 * fusee.wob, 1.25 * u);
  if (S.mode === 'fin') { // le système solaire dans l'ordre, Soleil compris ; la fusée passe derrière
    dessinerLaFusee();
    const rangee = [-1, 1, 2, 8, 9, 0, 3, 4, 5, 6, 7], large = W >= 11 * 70 * u, haut = large ? 11 : 6;
    const pas = Math.min(W / (haut + .7), 96 * u), R = Math.min(pas * .32, 32 * u);
    rangee.forEach((type, i) => {
      const rang = large || i < haut ? 0 : 1, k = i - rang * haut, n = rang ? rangee.length - haut : haut;
      const px = W / 2 + (k - (n - 1) / 2) * pas;
      const py = J.finY + (large ? 0 : (rang ? 1 : -1) * R * 1.4) + Math.sin(S.t * 2.4 + i * .9) * 5 * u;
      if (type < 0) { dessinerSoleil(px, py, R * .82, true); return; }
      const rr2 = type === 0 ? R * .6 : (type === 4 ? R * .8 : (type === 9 ? R * .9 : R));
      if (type === 4) dessinerLunes(px, py, rr2, false);
      dessinerPlanete(px, py, rr2, type, true);
      if (type === 4) dessinerLunes(px, py, rr2, true);
    });
  }
  cailloux.forEach(dessinerCaillou);
  amis.forEach(a => a.astro
    ? dessinerAstronaute(a.x, a.y, u, Math.sin(S.t * 1.6 + a.p) * .3, a.p)
    : dessinerBlop(a.x, a.y, 22 * u, a.ci, a.p, a.esp));
  etoiles.forEach(e => dessinerEtoile(e.x, e.y, 18 * u, Math.sin(S.t * 2.2 + e.p) * .28, true));

  if (J.comete) {
    J.comete.trace.forEach((p, i) => {
      g.globalAlpha = (1 - i / J.comete.trace.length) * .85;
      g.fillStyle = FETE[i % FETE.length];
      g.beginPath(); g.arc(p.x, p.y, (15 - i * .45) * u, 0, TAU); g.fill();
    });
    g.globalAlpha = 1;
    dessinerEtoile(J.comete.x, J.comete.y, 21 * u, S.t * 3, false, true);
  }

  // doigt fantôme tant que personne n'a touché
  if (S.mode === 'jeu' && !J.touche) {
    const x = fusee.tx, y = fusee.ty + 62 * u, a = (S.t * 1.2) % 1;
    g.strokeStyle = C.creme; g.lineWidth = 3 * u;
    g.globalAlpha = (1 - a) * .7; g.beginPath(); g.arc(x, y, (16 + a * 24) * u, 0, TAU); g.stroke();
    g.globalAlpha = .85; g.fillStyle = C.creme; g.beginPath(); g.arc(x, y, 13 * u, 0, TAU); g.fill();
    g.globalAlpha = 1;
  }

  if (S.mode !== 'fin') dessinerLaFusee();

  parts.forEach(p => {
    g.globalAlpha = clamp(p.vie / p.max * 1.6, 0, 1); g.fillStyle = p.c;
    if (p.forme) { g.save(); g.translate(p.x, p.y); g.rotate(p.r); tracerEtoile(p.s * 1.5, p.s * .7); g.fill(); g.restore(); }
    else { g.beginPath(); g.arc(p.x, p.y, p.s, 0, TAU); g.fill(); }
  });
  g.globalAlpha = 1;

  // les dix cases d'étoiles
  if (S.mode === 'jeu') {
    const y = yCases(), pas = Math.min(27 * u, (W - 40) / 10);
    for (let i = 0; i < 10; i++) {
      const plein = i < S.slots, x = W / 2 + (i - 4.5) * pas;
      const saut = plein && J.fete ? Math.sin(S.t * 9 + i * .6) * 3 * u : 0;
      dessinerEtoile(x, y + saut, 10 * u, 0, false, plein);
    }
    // médailles de planètes
    const acquises = Math.min(N, S.planets), rm = rMedaille();
    for (let i = 0; i < N; i++) {
      const m = posMedaille(i);
      if (i < acquises) dessinerPlanete(m.x, m.y + (J.finale > 0 ? Math.sin(S.t * 9 + i) * 4 * u : 0), rm, ORDRE[i], false);
      else { g.strokeStyle = 'rgba(255,243,223,.3)'; g.lineWidth = 2 * u; g.setLineDash([4 * u, 5 * u]); g.beginPath(); g.arc(m.x, m.y, rm * .92, 0, TAU); g.stroke(); g.setLineDash([]); }
    }
  }
}
