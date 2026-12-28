/* Réglages du jeu : couleurs, étapes du voyage, notes de musique.
   C'est le fichier à ouvrir pour changer une règle sans toucher au reste. */

// Les couleurs viennent des jetons CSS (css/jetons.css) : une seule source pour la page et le canvas.
const css = getComputedStyle(document.documentElement);
const jeton = nom => css.getPropertyValue(nom).trim();
export const C = {
  nuit: jeton('--nuit'), tomate: jeton('--tomate'), soleil: jeton('--soleil'),
  or: jeton('--or'), creme: jeton('--creme'), lagon: jeton('--lagon'),
};
export const TRAIT = jeton('--trait');
export const FETE = [C.soleil, C.tomate, C.lagon, '#f78fb3', C.creme, '#6ec6ff']; // feux d'artifice

/* Types d'astres, tels que dessin/astres.js sait les dessiner. */
export const NOMS = ['La Lune', 'Mercure', 'Vénus', 'Mars', 'Jupiter', 'Saturne', 'Uranus', 'Neptune', 'La Terre', 'La station ISS'];

/* Le voyage, du Soleil vers le large : Mercure, Vénus, Terre, ISS, Lune, Mars, Jupiter, Saturne, Uranus, Neptune. */
export const ORDRE = [1, 2, 8, 9, 0, 3, 4, 5, 6, 7];
export const N = ORDRE.length;          // dix étapes
export const ETOILES_PAR_ETAPE = 10;    // dix étoiles par étape : cent au total

/* Taille du Soleil vu depuis chaque étape : il rapetisse quand on s'éloigne. */
export const SOLEIL = [90, 76, 60, 60, 60, 50, 40, 30, 22, 16];

/* Io, Europe, Ganymède, Callisto : couleur, taille et distance à Jupiter. */
export const LUNES = [['#f2d04a', .09, 1.3], ['#efe8d6', .08, 1.52], ['#b8a48c', .12, 1.74], ['#8a7b6e', .11, 1.96]];

/* Couleurs des sélénites : corps, contour. */
export const BLOPS = [['#7be36a', '#3fa84a'], ['#f78fb3', '#d4588a'], ['#6ec6ff', '#3b8fd6'], ['#ffb347', '#e07f1f'], ['#b79cff', '#7d5fd6']];

/* Gamme pentatonique : chaque étoile attrapée monte d'une note jusqu'à la fête. */
export const GAMME = [329.63, 392, 440, 523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66];
