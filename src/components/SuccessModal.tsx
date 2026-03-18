import React from 'react';

interface SuccessModalProps {
  isOpen: boolean;
  moves: number;
  time: string;
  onClose: () => void;
}

export function SuccessModal({ isOpen, moves, time, onClose }: SuccessModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full transform animate-bounce-in">
        <div className="text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">恭喜完成！</h2>
          <div className="space-y-3 mb-6">
            <div className="bg-blue-50 rounded-lg p-3">
              <div className="text-sm text-gray-600">用时</div>
              <div className="text-2xl font-bold text-blue-600">{time}</div>
            </div>
            <div className="bg-purple-50 rounded-lg p-3">
              <div className="text-sm text-gray-600">步数</div>
              <div className="text-2xl font-bold text-purple-600">{moves}</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            再玩一次
          </button>
        </div>
      </div>
    </div>
  );
}
