import { useState, useCallback, useEffect } from 'react';
import { PuzzlePiece } from '@/types';
import { createPuzzlePieces, checkCompletion, swapPieces } from '@/utils/puzzleUtils';

export function usePuzzle(imageUrl: string, gridSize: number = 3) {
  const [pieces, setPieces] = useState<PuzzlePiece[]>([]);
  const [selectedPiece, setSelectedPiece] = useState<number | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const [moves, setMoves] = useState(0);

  const initializePuzzle = useCallback(() => {
    const newPieces = createPuzzlePieces(imageUrl, gridSize);
    setPieces(newPieces);
    setSelectedPiece(null);
    setIsComplete(false);
    setMoves(0);
  }, [imageUrl, gridSize]);

  useEffect(() => {
    initializePuzzle();
  }, [initializePuzzle]);

  const handlePieceClick = useCallback((index: number) => {
    if (isComplete) return;

    if (selectedPiece === null) {
      setSelectedPiece(index);
    } else {
      if (selectedPiece !== index) {
        const newPieces = swapPieces(pieces, selectedPiece, index);
        setPieces(newPieces);
        setMoves(prev => prev + 1);

        const completed = checkCompletion(newPieces);
        if (completed) {
          setIsComplete(true);
        }
      }
      setSelectedPiece(null);
    }
  }, [selectedPiece, pieces, isComplete]);

  const resetPuzzle = useCallback(() => {
    initializePuzzle();
  }, [initializePuzzle]);

  return {
    pieces,
    selectedPiece,
    isComplete,
    moves,
    handlePieceClick,
    resetPuzzle,
  };
}
