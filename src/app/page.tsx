'use client';

import React, { useEffect, useState } from 'react';
import { usePuzzle } from '@/hooks/usePuzzle';
import { useTimer } from '@/hooks/useTimer';
import { PuzzleBoard } from '@/components/PuzzleBoard';
import { GameControls } from '@/components/GameControls';
import { SuccessModal } from '@/components/SuccessModal';

const BIRD_IMAGES = [
  { name: '美洲乌鸦', path: '/images/American%20Crow%401x.png' },
  { name: '美洲隼', path: '/images/American%20Kestrel%401x.png' },
  { name: '巴尔的摩金莺', path: '/images/Baltimore%20Oriole%401x.png' },
  { name: '家燕', path: '/images/Barn%20Swallow%401x.png' },
  { name: '带鱼狗', path: '/images/Belted%20Kingfisher%401x.png' },
  { name: '棕头牛鹂', path: '/images/Brown-headed%20Cowbird%401x.png' },
  { name: '雪松太平鸟', path: '/images/Cedar%20Waxwing%401x.png' },
  { name: '栗颊雀', path: '/images/Chipping%20Sparrow%401x.png' },
  { name: '普通拟鹂', path: '/images/Common%20Grackle%401x.png' },
  { name: '库珀鹰', path: '/images/Cooper%27s%20Hawk%401x.png' },
  { name: '东菲比霸鹟', path: '/images/Eastern%20Phoebe%401x.png' },
  { name: '欧洲椋鸟', path: '/images/European%20Starling%401x.png' },
  { name: '家朱雀', path: '/images/House%20Finch%401x.png' },
  { name: '家鹪鹩', path: '/images/House%20Wren%401x.png' },
  { name: '靛蓝彩鹀', path: '/images/Indigo%20Bunting%401x.png' },
  { name: '双领鸻', path: '/images/Killdeer%401x.png' },
  { name: '北扑翅鴷', path: '/images/Northern%20Flicker%401x.png' },
  { name: '北美反舌鸟', path: '/images/Northern%20Mockingbird%401x.png' },
  { name: '鹗', path: '/images/Osprey%401x.png' },
  { name: '歌带鹀', path: '/images/Song%20Sparrow%401x.png' },
  { name: '斯特勒松鸦', path: '/images/Steller%27s%20Jay%401x.png' },
  { name: '火鸡兀鹫', path: '/images/Turkey%20Vulture%401x.png' },
  { name: '林鸳鸯', path: '/images/Wood%20Duck%401x.png' },
  { name: '啄木鸟', path: '/images/Woodpecker%401x.png' },
  { name: '黄莺', path: '/images/Yellow%20Warbler%401x.png' },
];

const GRID_SIZE = 3;

export default function Home() {
  const [currentBirdIndex, setCurrentBirdIndex] = useState(0);
  const currentBird = BIRD_IMAGES[currentBirdIndex];

  const {
    pieces,
    selectedPiece,
    isComplete,
    moves,
    handlePieceClick,
    resetPuzzle,
  } = usePuzzle(currentBird.path, GRID_SIZE);

  const { formattedTime, resetTimer } = useTimer(!isComplete);

  const handleReset = () => {
    resetPuzzle();
    resetTimer();
  };

  const handleChangeBird = (direction: 'prev' | 'next') => {
    if (direction === 'prev') {
      setCurrentBirdIndex((prev) => (prev === 0 ? BIRD_IMAGES.length - 1 : prev - 1));
    } else {
      setCurrentBirdIndex((prev) => (prev === BIRD_IMAGES.length - 1 ? 0 : prev + 1));
    }
  };

  useEffect(() => {
    if (isComplete) {
      setTimeout(() => {
        const audio = new Audio();
        audio.play().catch(() => {});
      }, 100);
    }
  }, [isComplete]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-2">
            🐦 鸟类拼图游戏
          </h1>
          <p className="text-gray-600 text-lg">
            点击两个拼图块进行交换，完成拼图挑战！
          </p>
        </div>

        <div className="w-full max-w-md mx-auto mb-6">
          <div className="bg-white rounded-xl shadow-lg p-4">
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={() => handleChangeBird('prev')}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-semibold"
              >
                ← 上一只
              </button>
              <div className="text-center flex-1">
                <div className="text-sm text-gray-500">当前鸟类</div>
                <div className="text-lg font-bold text-gray-800">{currentBird.name}</div>
                <div className="text-xs text-gray-400">{currentBirdIndex + 1} / {BIRD_IMAGES.length}</div>
              </div>
              <button
                onClick={() => handleChangeBird('next')}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-semibold"
              >
                下一只 →
              </button>
            </div>
          </div>
        </div>

        <GameControls
          moves={moves}
          formattedTime={formattedTime}
          onReset={handleReset}
          isComplete={isComplete}
        />

        <PuzzleBoard
          pieces={pieces}
          gridSize={GRID_SIZE}
          selectedPiece={selectedPiece}
          onPieceClick={handlePieceClick}
        />

        <SuccessModal
          isOpen={isComplete}
          moves={moves}
          time={formattedTime}
          onClose={handleReset}
        />
      </div>
    </main>
  );
}
