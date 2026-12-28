/* Les règles : ce qui apparaît, ce qui s'attrape, les fêtes d'arrivée, la fin et la relance.
   avancer(dt) fait progresser le jeu d'une image ; rendu.js se charge ensuite de le dessiner. */
import { TAU, rnd, clamp } from './outils.js';
import { W, H, u, calme } from './ecran.js';
import { C, FETE, BLOPS, NOMS, ORDRE, N, SOLEIL, ETOILES_PAR_ETAPE } from './config.js';
import { S, J, fusee, etoiles, cailloux, amis, parts } from './etat.js';
import { audio, ding, boing, blop, youpi, fanfare, scintiller, siffler } from './son.js';
import { part, gerbe } from './particules.js';
import { posMedaille, yNomFete } from './disposition.js';
import { majScore, annoncer, montrerNom, afficherAccueil, afficherFin, validerPrenom } from './interface.js';

export function gagner(n, x, y) {
  for (let i = 0; i < n; i++) {
    if (S.slots < ETOILES_PAR_ETAPE) { S.slots++; S.total++; } // le compteur finit pile à cent
    ding(S.slots - 1, i * .09);
  }
  gerbe(x, y, 10 + n * 4, [C.soleil, C.creme, C.or], .7);
  majScore(true);
  if (S.slots >= ETOILES_PAR_ETAPE && !J.fete) J.feteDue = true; // lancée en fin d'image, jamais au milieu d'une boucle
}

export function lancerFete() {
  etoiles.forEach(e => gerbe(e.x, e.y, 6, [C.soleil, C.creme], .5));
  cailloux.forEach(c => gerbe(c.x, c.y, 6, ['#8f86bd', '#c4bce3'], .5));
  amis.forEach(a => gerbe(a.x, a.y, 6, [a.c, C.creme], .5));
  etoiles.length = 0; cailloux.length = 0; amis.length = 0; J.comete = null;
  J.fete = { t: 0, type: ORDRE[S.planets % N], tFeu: 0 };
  annoncer(NOMS[J.fete.type], yNomFete());
  fanfare(false);
}

export function finFete() {
  S.planets++; S.slots = 0; J.fete = null; montrerNom(false); J.tEtoile = .3; J.tCaillou = 5; J.tComete = 8; J.tAmi = 1.5;
  const m = posMedaille((S.planets - 1) % N);
  gerbe(m.x, m.y, 14, FETE, .5); ding(9);
  if (S.planets >= N) { J.finale = 3.4; fanfare(true); }
}

export function montrerFin() {
  S.mode = 'fin'; J.finale = 0; afficherFin(true);
  etoiles.length = 0; cailloux.length = 0; amis.length = 0; J.comete = null;
  ding(3); ding(5, .12); ding(8, .24);
}

export function demarrer() {
  audio();
  if (S.mode === 'jeu') return;
  validerPrenom();
  S.mode = 'jeu'; afficherAccueil(false); J.touche = false;
  etoiles.length = 0; J.tEtoile = .4; ding(2); ding(4, .1); ding(7, .2);
}

export function viser(e) {
  fusee.tx = clamp(e.clientX, 26 * u, W - 26 * u);
  fusee.ty = clamp(e.clientY - 62 * u, 54 * u, H - 44 * u);
}

export function avancer(dt) {
  S.t += dt;
  const jeu = S.mode === 'jeu';

  // fusée : suit le doigt, ou fait la démonstration toute seule
  if (S.mode === 'fin') {
    fusee.tx = W / 2 + Math.cos(S.t * .7) * W * .4; fusee.ty = H / 2 + Math.sin(S.t * 1.1) * H * .38; // elle se promène, dessinée derrière les planètes
    J.tFin -= dt; if (J.tFin <= 0) { J.tFin = calme ? 1.8 : .9; gerbe(rnd(W * .1, W * .9), rnd(H * .08, H * .5), 22, FETE, 1); }
  } else if (!jeu) {
    const cote = W > H * 1.2;
    fusee.tx = cote ? W * .84 : W / 2; fusee.ty = (cote ? H * .55 : H * .84) + Math.sin(S.t * 2) * 8 * u;
  } else if (!J.touche) {
    fusee.tx = W / 2 + Math.sin(S.t * 1.3) * W * .28; fusee.ty = H * .66;
  }
  const k = 1 - Math.exp(-dt * 11), dx = (fusee.tx - fusee.x) * k;
  fusee.x += dx; fusee.y += (fusee.ty - fusee.y) * k;
  fusee.tilt += (clamp(dx / Math.max(dt, .001) * .0014 / u, -.5, .5) - fusee.tilt) * Math.min(1, dt * 9);
  fusee.wob = Math.max(0, fusee.wob - dt * 2.2);
  J.soleilR += (SOLEIL[S.planets % N] - J.soleilR) * Math.min(1, dt * .8);
  J.tTrainee -= dt;
  if (J.tTrainee <= 0 && !calme) { J.tTrainee = .04; part(fusee.x + rnd(-4, 4) * u, fusee.y + 44 * u, rnd(-12, 12), rnd(90, 150) * u, .45, C.creme, rnd(2, 4) * u); }

  // apparitions
  if (!J.fete && J.finale <= 0) {
    J.tEtoile -= dt;
    if (J.tEtoile <= 0 && etoiles.length < 7) {
      J.tEtoile = jeu ? rnd(.6, .9) : 1.3;
      etoiles.push({ x: rnd(34 * u, W - 34 * u), y: -30 * u, vy: H / 5.5 * rnd(.85, 1.15), p: rnd(0, TAU) });
    }
    if (jeu && S.total >= 2) {
      J.tAmi -= dt;
      if (J.tAmi <= 0 && amis.length < 2) {
        J.tAmi = rnd(2.8, 4.2);
        const astro = Math.random() < .45;
        const ci = Math.floor(rnd(0, 5));
        amis.push({ astro, ci, esp: Math.floor(rnd(0, 3)), x: rnd(50 * u, W - 50 * u), x0: 0, y: -50 * u, vy: H / 8, p: rnd(0, TAU), c: astro ? C.creme : BLOPS[ci][0] });
        amis[amis.length - 1].x0 = amis[amis.length - 1].x;
      }
    }
    if (jeu && S.total >= 8) {
      J.tCaillou -= dt;
      if (J.tCaillou <= 0 && cailloux.length < 1) {
        J.tCaillou = rnd(5, 8);
        const forme = []; for (let i = 0; i < 9; i++) forme.push(rnd(.78, 1.1));
        cailloux.push({ x: rnd(40 * u, W - 40 * u), y: -40 * u, vx: rnd(-25, 25) * u, vy: H / 7.5, r: rnd(19, 27) * u, rot: 0, vr: rnd(-1, 1), forme, choc: false });
      }
    }
    if (jeu && S.total >= 3 && !J.comete) {
      J.tComete -= dt;
      if (J.tComete <= 0) {
        J.tComete = rnd(12, 17);
        const sens = Math.random() < .5 ? 1 : -1;
        J.comete = { x: sens > 0 ? -40 * u : W + 40 * u, y0: H * rnd(.24, .46), sens, t: 0, y: 0, trace: [] };
        siffler();
      }
    }
  }

  const rAttrape = 54 * u;
  for (let i = etoiles.length - 1; i >= 0; i--) {
    const e = etoiles[i]; if (!e) continue; e.y += e.vy * dt;
    if (jeu) {
      const ex = fusee.x - e.x, ey = fusee.y - e.y, d = Math.hypot(ex, ey);
      if (d < 120 * u) { e.x += ex * dt * 2.6; e.y += ey * dt * 1.2; }
      if (d < rAttrape) { etoiles.splice(i, 1); gagner(1, e.x, e.y); continue; }
    }
    if (e.y > H + 40 * u) etoiles.splice(i, 1);
  }
  for (let i = amis.length - 1; i >= 0; i--) {
    const a = amis[i]; if (!a) continue; a.y += a.vy * dt;
    a.x = clamp(a.x0 + Math.sin(S.t * 1.4 + a.p) * 34 * u, 30 * u, W - 30 * u);
    if (jeu && Math.hypot(fusee.x - a.x, fusee.y - a.y) < rAttrape * 1.1) {
      amis.splice(i, 1);
      if (a.astro) { youpi(); gerbe(a.x, a.y, 14, [C.creme, C.lagon, C.tomate], .8); gagner(2, a.x, a.y); }
      else { blop(); gerbe(a.x, a.y, 14, [a.c, C.creme], .8); gagner(1, a.x, a.y); }
      continue;
    }
    if (a.y > H + 50 * u) amis.splice(i, 1);
  }
  for (let i = cailloux.length - 1; i >= 0; i--) {
    const c = cailloux[i]; if (!c) continue; c.x += c.vx * dt; c.y += c.vy * dt; c.rot += c.vr * dt;
    if (!c.choc && Math.hypot(fusee.x - c.x, fusee.y - c.y) < c.r + 26 * u) {
      c.choc = true; c.vx = (c.x < fusee.x ? -1 : 1) * 240 * u; c.vy = -120 * u; c.vr *= 5;
      if (!calme) fusee.wob = 1;
      boing(); gerbe(c.x, c.y, 8, ['#8f86bd', '#c4bce3'], .45);
    }
    if (c.choc) c.vy += 260 * u * dt;
    if (c.y > H + 60 * u || c.x < -80 * u || c.x > W + 80 * u) cailloux.splice(i, 1);
  }
  if (J.comete) {
    const c = J.comete; c.t += dt;
    c.x += c.sens * (W + 80 * u) / 5 * dt;
    c.y = c.y0 + Math.sin(c.t * 1.6) * 46 * u;
    c.trace.unshift({ x: c.x, y: c.y }); if (c.trace.length > 26) c.trace.pop();
    if (Math.hypot(fusee.x - c.x, fusee.y - c.y) < rAttrape * 1.15) { const x = c.x, y = c.y; J.comete = null; gerbe(x, y, 26, FETE, 1); gagner(3, x, y); }
    else if (c.x < -60 * u || c.x > W + 60 * u) J.comete = null;
  }
  if (J.feteDue) { J.feteDue = false; if (!J.fete) lancerFete(); }
  if (J.fete) {
    J.fete.t += dt; J.fete.tFeu -= dt;
    montrerNom(J.fete.t > .8 && J.fete.t < 3.2);
    if (J.fete.t > .7 && J.fete.t < 3.2 && J.fete.tFeu <= 0) {
      J.fete.tFeu = calme ? .6 : .28;
      gerbe(rnd(W * .12, W * .88), rnd(H * .1, H * .62), 26, FETE, 1);
      scintiller();
    }
    if (J.fete.t >= 4.2) finFete();
  }
  if (J.finale > 0) {
    J.finale -= dt;
    if (!calme || Math.random() < .3) part(rnd(0, W), -10, rnd(-30, 30), rnd(160, 320) * u, 2.2, FETE[Math.floor(rnd(0, 6))], rnd(4, 8) * u, 1, 0);
    if (Math.random() < dt * 5) gerbe(rnd(W * .1, W * .9), rnd(H * .1, H * .6), 22, FETE, 1);
    if (J.finale <= 0 && S.planets >= N) montrerFin();
  }
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i]; p.vie -= dt;
    if (p.vie <= 0) { parts.splice(i, 1); continue; }
    p.vy += p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 4;
  }
}

export function rejouer() {
  audio();
  S.total = 0; S.slots = 0; S.planets = 0;
  J.finale = 0; J.fete = null; J.feteDue = false;
  S.mode = 'jeu'; afficherFin(false);
  etoiles.length = 0; J.tEtoile = .4; J.tAmi = 2.5; J.tCaillou = 5; J.tComete = 9;
  majScore(false); ding(2); ding(4, .1); ding(7, .2);
}
