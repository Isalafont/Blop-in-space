/* Tout ce qui est en HTML par-dessus le canvas : compteur, nom de l'étape, écrans, prénom. */
import { H, calme } from './ecran.js';
import { S, J } from './etat.js';

const $ = id => document.getElementById(id);
export const el = {
  accueil: $('accueil'), fin: $('fin'), place: $('place'),
  jouer: $('jouer'), rejouer: $('rejouer'), son: $('son'), prenom: $('prenom'),
};
const elN = $('n'), elNom = $('nom');
const CLE = 'blop-prenom';

export function majScore(pop) {
  elN.textContent = S.total;
  if (!pop || calme) return;
  elN.classList.remove('score__nombre--saute'); void elN.offsetWidth; elN.classList.add('score__nombre--saute');
}

export const annoncer = (nom, y) => {
  elNom.textContent = nom;
  elNom.style.top = Math.round(y) + 'px'; // juste sous la planète (js/disposition.js)
  elNom.style.setProperty('--k', nom.length > 9 ? (9 / nom.length).toFixed(3) : '1');
};
export const montrerNom = vu => elNom.classList.toggle('nom-planete--visible', vu);
export const afficherAccueil = vu => { el.accueil.hidden = !vu; };
export const refleterSon = actif => el.son.setAttribute('aria-pressed', String(actif));

export function mesurerFin() {
  const b = el.place.getBoundingClientRect();
  J.finY = b.top + b.height / 2 || H / 2;
}
export function afficherFin(vu) {
  el.fin.hidden = !vu;
  if (vu) mesurerFin();
}

/* Le prénom s'affiche dans le titre et sur l'écran de fin. Vide, le jeu garde son nom : Blop. */
export function majPrenom(valeur, ecrire) {
  const nom = String(valeur == null ? '' : valeur).trim().slice(0, 14);
  J.prenom = nom;
  if (ecrire) el.prenom.value = nom;
  const gros = nom || 'Blop';
  const retrecir = (texte, max) => texte.length > max ? (max / texte.length).toFixed(3) : '1';
  $('titreGros').textContent = gros; $('titreGros').style.setProperty('--k', retrecir(gros, 6));
  $('finGros').textContent = nom ? 'Bravo' : 'Bravo !';
  $('finPetit').textContent = nom ? nom + ' !' : '100 étoiles !'; $('finPetit').style.setProperty('--k', retrecir(nom, 9));
  try { localStorage.setItem(CLE, nom); } catch (e) {}
}
export function validerPrenom() {
  majPrenom(el.prenom.value, true);
  el.prenom.blur(); // referme le clavier du téléphone
}
export function initialiserPrenom() {
  let nom = '';
  try { nom = localStorage.getItem(CLE) || ''; } catch (e) {}
  majPrenom(nom, true);
  el.prenom.addEventListener('input', () => majPrenom(el.prenom.value, false));
}
