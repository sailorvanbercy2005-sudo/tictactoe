# Morpion (Tic-Tac-Toe)

Jeu de morpion développé en Angular. Le joueur affronte un adversaire informatique qui place ses pions aléatoirement sur les cases libres.

## Prérequis

- Node.js 20.19 ou supérieur
- npm

Vérifier les versions installées :

```
node --version
npm --version
```

## Installation

À la racine du projet :

```
npm install
```

## Lancer l'application

```
ng serve
```

Puis ouvrir un navigateur à l'adresse indiquée dans le terminal (par défaut http://localhost:4200).

Si la commande `ng` n'est pas reconnue, utiliser :

```
npm start
```

## Comment jouer

1. Au démarrage, choisir son pion : croix (X) ou rond (O).
2. Le joueur humain commence toujours. Cliquer sur une case libre pour jouer. L'ordinateur répond immédiatement sur une case libre au hasard.
3. La partie s'arrête dès qu'un joueur aligne le nombre de pions requis, ou sur un match nul si le plateau est plein.

## Commandes disponibles pendant la partie

- **Annuler** : revient au tour précédent (disponible uniquement en cours de partie).
- **Rejouer** : relance une partie avec le même pion.
- **Changer de pion** : revient à l'écran de choix du pion.

## Faire évoluer le jeu

Les règles du jeu sont centralisées dans un seul fichier : `src/app/game/config.ts`.

Pour passer d'un plateau 3x3 à un plateau 4x4 où il faut aligner 4 pions pour gagner, modifier les valeurs par défaut :

```
export const DEFAULT_CONFIG: GameConfig = {
  size: 4,       // plateau 4x4
  winLength: 4,  // 4 pions alignés pour gagner
};
```

L'interface (taille de la grille) et la logique (détection de victoire) s'adaptent automatiquement à ces valeurs.

Le pion du joueur n'est pas défini ici : il est choisi au lancement de chaque partie via l'écran de sélection.

Les réglages visuels (couleurs des pions, taille des cases, espacements) sont centralisés dans `src/styles.css`, dans le bloc `:root`.

## Structure du projet

Le code est organisé en deux couches distinctes :

- **Domaine** (`src/app/game/`, fichiers TypeScript purs) : les règles du jeu, sans aucune dépendance à Angular (types, configuration, construction du plateau, détection de victoire, coup de l'ordinateur).
- **Couche Angular** : un service de gestion d'état à base de signals (`game-store.ts`) et des composants d'affichage (plateau, cellule, contrôles).
