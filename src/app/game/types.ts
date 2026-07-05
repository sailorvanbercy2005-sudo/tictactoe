// Un joueur = 2 type --> X ou O
export type Player = 'X' | 'O';

// Une case = soit occupée par un joueur soit vide
export type Cells = Player | null;

// Le plateau = matrice 2D de cases
export type Board = Cells[][];

// Un coup joué : on retient qui a joué et la position du coup
export interface Move {
    row : number;
    col: number;
    player: Player;
}

// Statut dérivé de la partie
export type GameStatus =
    | {kind: 'playing'; currentPlayer: Player}
    | {kind :'won'; winner : Player; line : Move[]}
    | {kind : 'draw'}; // ne pas mettre player et line permet d'empêcher de désigner un gagnant en cas de nul
