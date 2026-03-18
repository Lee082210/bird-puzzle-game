export interface PuzzlePiece {
  id: number;
  currentIndex: number;
  correctIndex: number;
  imageUrl: string;
}

export interface GameState {
  pieces: PuzzlePiece[];
  isComplete: boolean;
  moves: number;
  gridSize: number;
}
