import React from 'react';

interface GameControlsProps {
  moves: number;
  formattedTime: string;
  onReset: () => void;
  isComplete: boolean;
}

export function GameControls({ moves, formattedTime, onReset, isComplete }: GameControlsProps) {
  return (
    <div className="w-full max-w-md mx-auto mb-6">
      <div className="flex items-center justify-between bg-white rounded-xl shadow-lg p-4">
        <div className="flex gap-6">
          <div className="text-center">
            <div className="text-sm text-gray-500 font-medium">时间</div>
            <div className="text-2xl font-bold text-blue-600">{formattedTime}</div>
          </div>
          <div className="text-center">
            <div className="text-sm text-gray-500 font-medium">步数</div>
            <div className="text-2xl font-bold text-purple-600">{moves}</div>
          </div>
        </div>
        <button
          onClick={onReset}
          className="px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
        >
          重新开始
        </button>
      </div>
    </div>
  );
}
