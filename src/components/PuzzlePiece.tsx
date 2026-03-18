import React, { useEffect, useRef } from 'react';
import { PuzzlePiece as PuzzlePieceType } from '@/types';

interface PuzzlePieceProps {
  piece: PuzzlePieceType;
  gridSize: number;
  isSelected: boolean;
  onClick: () => void;
  pieceSize: number;
}

export function PuzzlePiece({ piece, gridSize, isSelected, onClick, pieceSize }: PuzzlePieceProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    
    img.onload = () => {
      const imgWidth = img.width;
      const imgHeight = img.height;
      
      const row = Math.floor(piece.id / gridSize);
      const col = piece.id % gridSize;
      
      const sliceWidth = imgWidth / gridSize;
      const sliceHeight = imgHeight / gridSize;
      
      const sx = col * sliceWidth;
      const sy = row * sliceHeight;
      
      canvas.width = pieceSize;
      canvas.height = pieceSize;
      
      ctx.clearRect(0, 0, pieceSize, pieceSize);
      ctx.drawImage(
        img,
        sx, sy, sliceWidth, sliceHeight,
        0, 0, pieceSize, pieceSize
      );
    };

    img.onerror = () => {
      console.error('Failed to load image:', piece.imageUrl);
    };

    img.src = piece.imageUrl;
  }, [piece.imageUrl, piece.id, gridSize, pieceSize]);

  return (
    <div
      onClick={onClick}
      className={`
        relative cursor-pointer transition-all duration-200
        border-2 rounded-lg overflow-hidden
        ${isSelected ? 'border-yellow-400 scale-95 shadow-lg' : 'border-gray-300 hover:border-blue-400'}
      `}
      style={{
        width: pieceSize,
        height: pieceSize,
      }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full"
      />
      {isSelected && (
        <div className="absolute inset-0 bg-yellow-400 bg-opacity-20 pointer-events-none" />
      )}
    </div>
  );
}
