# Blop dans l'espace

![Arrivée sur Saturne, sur tablette : la planète sourit, deux sélénites sautent à côté et la fusée arrive](docs/captures/tablette-saturne.png)

Un petit jeu tactile pour les **3 à 5 ans**. On pilote une fusée du bout du doigt, on attrape des étoiles et on traverse **notre système solaire**, du Soleil jusqu'à Neptune. Dix étoiles par étape, dix étapes : à l'arrivée, on a **compté jusqu'à 100**.

**▶ Jouer : https://isalafont.github.io/Blop-in-space/**

Sur téléphone ou tablette, de préférence, mais aussi sur ordinateur, à la souris ou au clavier. Rien à installer, rien à lire pour jouer, et on ne peut pas perdre.

## Ce qu'on y fait

| | | |
|:-:|:-:|:-:|
| <img src="docs/captures/1-accueil.png" width="230" alt="Écran d'accueil : le titre, un champ pour le prénom et un gros bouton rouge pour jouer"> | <img src="docs/captures/2-jeu.png" width="230" alt="En jeu : la fusée, des étoiles souriantes, un astronaute, deux sélénites et une comète"> | <img src="docs/captures/3-iss.png" width="230" alt="Arrivée à la station ISS, avec deux astronautes en sortie dans l'espace"> |
| On écrit son prénom | On attrape tout ce qui passe | On s'arrête à la station ISS |
| <img src="docs/captures/4-lune.png" width="230" alt="Arrivée sur la Lune : un astronaute y plante un drapeau"> | <img src="docs/captures/5-jupiter.png" width="230" alt="Arrivée sur Jupiter, avec sa tache rouge et ses lunes"> | <img src="docs/captures/6-fin.png" width="230" alt="Écran de fin : Bravo, 100 étoiles, et tout le système solaire dans l'ordre"> |
| On plante un drapeau sur la Lune | On salue Jupiter et ses quatre lunes | Bravo : 100 étoiles ! |

- **La fusée suit le doigt.** Tant que l'enfant n'a pas touché l'écran, elle bouge toute seule pour montrer comment faire.
- **Sur ordinateur**, la fusée se pilote avec les flèches du clavier ← ↑ → ↓ ou à la souris. La touche Entrée lance la partie depuis le champ du prénom.
- **Tout ce qui passe s'attrape** : les étoiles, les petits astronautes, les sélénites qui font « blop », et de temps en temps une comète arc-en-ciel.
- **Les cailloux ne font pas perdre.** Ils font juste rebondir et tournicoter la fusée.
- **Chaque arrivée est une fête** : la planète apparaît en grand, son nom s'affiche pour qu'un adulte puisse le lire, et un feu d'artifice éclate.
- **À la fin**, le prénom du joueur s'affiche avec tout le système solaire dans l'ordre, et un bouton permet de repartir.

## Ce qu'on y apprend

- **Compter jusqu'à 100, par paquets de dix.** Une rangée de dix étoiles se remplit en haut de l'écran ; quand elle est pleine, on change d'étape et le compteur affiche 10, 20, 30… jusqu'à 100.
- **L'ordre du système solaire**, en partant du Soleil :

  1. Mercure
  2. Vénus
  3. La Terre
  4. La station ISS
  5. La Lune
  6. Mars
  7. Jupiter, avec Io, Europe, Ganymède et Callisto
  8. Saturne
  9. Uranus
  10. Neptune

- **Le Soleil rapetisse** à mesure qu'on s'en éloigne : énorme près de Mercure, tout petit près de Neptune.

## Sous le capot

Du HTML, du CSS et du JavaScript, sans framework, sans dépendance et sans étape de build. Le jeu est dessiné dans un `<canvas>` ; le reste (titre, compteur, boutons, champ du prénom) est en HTML par-dessus.

```
index.html              la page : le canvas et les écrans HTML
manifest.webmanifest    pour l'installer sur l'écran d'accueil, en plein écran
css/
  style.css             point d'entrée, importe tout le reste
  jetons.css            variables : couleurs, typographie, espacements, échelle
  polices.css           polices embarquées
  base.css              réglages de page et animations partagées
  composants/           un fichier par composant (score, titre, champ, bouton-rond…)
js/
  main.js               point d'entrée : gestes du joueur et boucle du jeu
  config.js             réglages : étapes du voyage, couleurs, notes de musique
  etat.js               tout ce qui change pendant une partie
  regles.js             ce qui apparaît, ce qui s'attrape, les fêtes, la fin
  rendu.js              dessine une image, sans jamais modifier l'état
  interface.js          la partie HTML : compteur, nom de l'étape, écrans, prénom
  disposition.js        où poser les éléments fixes selon la taille de l'écran
  ecran.js              le canvas, sa taille, l'échelle du jeu
  son.js                les sons, synthétisés avec Web Audio (aucun fichier audio)
  particules.js         étincelles et feux d'artifice
  dessin/               formes, fusée, astres, personnages
polices/                Bagel Fat One et Baloo 2, avec leurs licences
icones/                 l'icône, en SVG et en PNG
docs/captures/          les images de ce README
```

Quelques choix :

- **Une seule source pour les couleurs.** Elles sont déclarées en variables CSS dans `css/jetons.css`, et le canvas les lit au démarrage (`js/config.js`). Changer `--tomate` change à la fois le bouton et la fusée.
- **Une seule échelle.** La variable `--u` vaut 1 sur un téléphone et jusqu'à 2,2 sur une tablette. Le canvas et le CSS s'en servent tous les deux, donc tout grandit ensemble.
- **Les règles et le dessin sont séparés.** `regles.js` fait avancer la partie, `rendu.js` la dessine.
- **Aucune donnée ne sort de l'appareil.** Pas de compte, pas de mesure d'audience, pas d'appel à un serveur tiers. Le prénom et le réglage du son sont gardés dans le navigateur (`localStorage`).

### Changer une règle

Tout se règle dans `js/config.js` : l'ordre des étapes (`ORDRE`), leurs noms (`NOMS`), le nombre d'étoiles par étape (`ETOILES_PAR_ETAPE`), la taille du Soleil vu de chaque étape (`SOLEIL`), la gamme des sons (`GAMME`).

## Lancer le jeu en local

Les modules JavaScript ne se chargent pas depuis un fichier ouvert directement : il faut un petit serveur.

```sh
ruby -run -e httpd . -p 8000
# ou
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000.

En ajoutant `?debug` à l'adresse, l'état du jeu est accessible dans la console par `window.jeu`. Par exemple, pour sauter à Saturne :

```js
jeu.S.planets = 7; jeu.S.total = 70; jeu.S.slots = 0;
```

## Mettre en ligne avec GitHub Pages

1. Pousser ce dossier sur la branche `main` d'un dépôt GitHub.
2. Dans le dépôt : **Settings → Pages → Build and deployment**, choisir **Deploy from a branch**, puis `main` et `/ (root)`.
3. Une à deux minutes plus tard, le jeu est en ligne à l'adresse `https://<compte>.github.io/<dépôt>/`.

Tous les chemins sont relatifs : le jeu fonctionne tel quel dans un sous-dossier.

## Accessibilité

Ce qui est en place :

- Aucun texte à lire pour jouer, pas de chronomètre, pas d'échec.
- De grandes cibles tactiles, et tout l'écran d'accueil lance le jeu.
- La fusée se pilote aussi à la souris et aux flèches du clavier.
- Le son se coupe d'un bouton, et le réglage est retenu.
- Les animations sont réduites quand le système demande moins de mouvement (`prefers-reduced-motion`).
- Le nom de chaque étape est annoncé aux lecteurs d'écran (`aria-live`).

La limite : le jeu lui-même est dessiné dans un canvas. Ce qui s'y passe (les étoiles, la position de la fusée) n'est pas restitué par un lecteur d'écran. C'est un jeu d'adresse visuel, et il n'a pas d'équivalent non visuel à ce jour.

## Crédits

- Conception : **Isabelle Lafont** — [isabellelafont.com](https://isabellelafont.com)
- Développé avec Claude (Anthropic), par allers-retours successifs.
- Tests et direction scientifique : un jeune expert du système solaire, intraitable sur l'ordre des planètes et sur la forme de la Terre.
- Polices : [Bagel Fat One](https://github.com/JAMO-TYPEFACE/BagelFat) et [Baloo 2](https://github.com/EkType/Baloo2), sous licence SIL Open Font License 1.1 (textes dans `polices/`).

## Droits

© 2026 Isabelle Lafont. Tous droits réservés.

On peut jouer librement et lire le code, mais pas copier, modifier ni redistribuer le jeu, ses dessins ou son code sans accord écrit. Les polices gardent leur propre licence (voir `polices/`).
