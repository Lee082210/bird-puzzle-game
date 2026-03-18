import React, { useState, useEffect } from 'react';
import { PuzzlePiece as PuzzlePieceType } from '@/types';
import { PuzzlePiece } from './PuzzlePiece';

interface PuzzleBoardProps {
  pieces: PuzzlePieceType[];
  gridSize: number;
  selectedPiece: number | null;
  onPieceClick: (index: number) => void;
}

export function PuzzleBoard({ pieces, gridSize, selectedPiece, onPieceClick }: PuzzleBoardProps) {
  const sortedPieces = [...pieces].sort((a, b) => a.currentIndex - b.currentIndex);
  const [pieceSize, setPieceSize] = useState(120);

  useEffect(() => {
    const updateSize = () => {
      const maxWidth = Math.min(window.innerWidth - 40, 500);
      const calculatedSize = Math.floor((maxWidth - 16) / gridSize);
      setPieceSize(calculatedSize);
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [gridSize]);

  return (
    <div className="w-full max-w-md mx-auto">
      <div
        className="grid gap-1 bg-gray-200 p-2 rounded-xl shadow-2xl"
        style={{
          gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
        }}
      >
        {sortedPieces.map((piece) => (
          <PuzzlePiece
            key={piece.id}
            piece={piece}
            gridSize={gridSize}
            pieceSize={pieceSize}
            isSelected={selectedPiece === piece.currentIndex}
            onClick={() => onPieceClick(piece.currentIndex)}
          />
        ))}
      </div>
    </div>
  );
}
