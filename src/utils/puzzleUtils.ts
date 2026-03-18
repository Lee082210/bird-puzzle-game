import { PuzzlePiece } from '@/types';

export function shuffleArray<T>(array: T[]): T[] {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

export function createPuzzlePieces(imageUrl: string, gridSize: number): PuzzlePiece[] {
  const totalPieces = gridSize * gridSize;
  const pieces: PuzzlePiece[] = [];

  for (let i = 0; i < totalPieces; i++) {
    pieces.push({
      id: i,
      currentIndex: i,
      correctIndex: i,
      imageUrl,
    });
  }

  const shuffledIndices = shuffleArray([...Array(totalPieces).keys()]);
  
  return pieces.map((piece, index) => ({
    ...piece,
    currentIndex: shuffledIndices[index],
  }));
}

export function checkCompletion(pieces: PuzzlePiece[]): boolean {
  return pieces.every((piece) => piece.currentIndex === piece.correctIndex);
}

export function swapPieces(pieces: PuzzlePiece[], index1: number, index2: number): PuzzlePiece[] {
  const newPieces = [...pieces];
  const piece1Index = newPieces.findIndex(p => p.currentIndex === index1);
  const piece2Index = newPieces.findIndex(p => p.currentIndex === index2);

  if (piece1Index !== -1 && piece2Index !== -1) {
    const temp = newPieces[piece1Index].currentIndex;
    newPieces[piece1Index] = {
      ...newPieces[piece1Index],
      currentIndex: newPieces[piece2Index].currentIndex,
    };
    newPieces[piece2Index] = {
      ...newPieces[piece2Index],
      currentIndex: temp,
    };
  }

  return newPieces;
}
