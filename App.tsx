import React, { useState } from 'react';
import QuizScreen from './components/QuizScreen';
import { QUIZ_DATA, ANIMAL_PRIZES, TOTAL_ROUNDS } from './constants';
import { AnimalPrize } from './types';

type GameState = 'start' | 'playing' | 'round-complete' | 'game-over';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('start');
  const [currentRound, setCurrentRound] = useState(0);
  const [score, setScore] = useState(0);
  const [prizesWon, setPrizesWon] = useState<AnimalPrize[]>([]);

  const handleStartGame = () => {
    setCurrentRound(0);
    setScore(0);
    setPrizesWon([]);
    setGameState('playing');
  };

  const handleRoundComplete = (success: boolean) => {
    if (success) {
      const newPrize = ANIMAL_PRIZES[currentRound];
      setPrizesWon(prev => [...prev, newPrize]);
      if (currentRound + 1 < TOTAL_ROUNDS) {
        setGameState('round-complete');
      } else {
        setGameState('game-over');
      }
    } else {
      setGameState('game-over');
    }
  };

  const handleNextRound = () => {
    setCurrentRound(prev => prev + 1);
    setGameState('playing');
  };

  const addScore = (points: number) => {
    setScore(prev => prev + points);
  };

  const renderGameState = () => {
    switch (gameState) {
      case 'start':
        return (
          <div className="text-center p-8 bg-black bg-opacity-50 rounded-2xl shadow-2xl border border-blue-800">
            <h1 className="text-5xl font-bold mb-4 text-yellow-300">Spanish Safari</h1>
            <p className="text-xl mb-8 text-blue-200">Learn Spanish and collect animal prizes!</p>
            <button
              onClick={handleStartGame}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full text-2xl transition-transform transform hover:scale-105"
            >
              Start Adventure
            </button>
          </div>
        );
      case 'playing':
        return (
          <QuizScreen
            roundNumber={currentRound + 1}
            questions={QUIZ_DATA[currentRound]}
            onRoundComplete={handleRoundComplete}
            totalScore={score}
            onAddScore={addScore}
          />
        );
      case 'round-complete': {
        const prize = ANIMAL_PRIZES[currentRound];
        return (
          <div className="text-center p-8 bg-black bg-opacity-50 rounded-2xl shadow-2xl border border-blue-800 animate-fadeIn">
            <h2 className="text-4xl font-bold mb-4 text-green-400">Round Complete!</h2>
            <p className="text-2xl mb-4 text-blue-200">You've won a new friend!</p>
            <div className="my-8 flex justify-center">
                <div className={`relative w-64 h-64 bg-blue-900 rounded-full flex items-center justify-center shadow-lg`}>
                    <img src={prize.imageUrl} alt={prize.name} className={`w-56 h-56 rounded-full object-cover ${prize.animation}`} />
                    <div className="absolute -bottom-4 bg-yellow-400 text-gray-900 px-4 py-1 rounded-full font-bold text-lg shadow-md">{prize.name}</div>
                </div>
            </div>
            <button
              onClick={handleNextRound}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-full text-xl transition-transform transform hover:scale-105"
            >
              Next Round
            </button>
          </div>
        );
      }
      case 'game-over': {
        const isWinner = prizesWon.length === TOTAL_ROUNDS;
        return (
          <div className="text-center p-8 bg-black bg-opacity-50 rounded-2xl shadow-2xl border border-blue-800 animate-fadeIn">
            <h2 className="text-4xl font-bold mb-4 text-yellow-300">{isWinner ? "Congratulations!" : "Game Over"}</h2>
            <p className="text-2xl mb-4 text-blue-200">{isWinner ? "You've completed the Spanish Safari!" : "Better luck next time!"}</p>
            <p className="text-xl mb-8">Your final score: <span className="font-bold text-white">{score}</span></p>
            <h3 className="text-3xl font-bold mt-8 mb-4">Your Animal Friends</h3>
            <div className="flex flex-wrap justify-center gap-4 max-w-lg mx-auto">
              {prizesWon.length > 0 ? prizesWon.map(p => (
                <div key={p.name} className="flex flex-col items-center">
                    <img src={p.imageUrl} alt={p.name} className="w-24 h-24 rounded-full object-cover border-4 border-yellow-400 shadow-lg" />
                    <span className="mt-2 font-semibold">{p.name}</span>
                </div>
              )) : <p className="text-gray-400">No animals collected on your adventure.</p>}
            </div>
            <button
              onClick={handleStartGame}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-full text-xl mt-8 transition-transform transform hover:scale-105"
            >
              Play Again
            </button>
          </div>
        );
      }
    }
  };

  return (
    <div className="bg-gradient-to-b from-blue-900 to-indigo-900 text-white min-h-screen flex flex-col items-center justify-center p-4 font-sans">
      <main className="w-full max-w-4xl flex-grow flex items-center justify-center">
        {renderGameState()}
      </main>
       <footer className="mt-auto py-4">
            <p className="text-gray-400 text-center">Your Animal Collection:</p>
            <div className="flex justify-center gap-2 mt-2 h-16">
              {ANIMAL_PRIZES.map((prize, index) => (
                <div key={prize.name} className="relative group">
                  <img
                    src={prizesWon[index]?.imageUrl || `data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1 1'%3e%3c/svg%3e`}
                    alt={prizesWon[index]?.name || 'Mystery Animal'}
                    className={`w-12 h-12 bg-gray-800 rounded-full object-cover border-2 transition-all ${prizesWon[index] ? 'border-yellow-400' : 'border-gray-600 filter grayscale opacity-50'}`}
                  />
                  {prizesWon[index] && <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-max px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity">{prizesWon[index].name}</div>}
                </div>
              ))}
            </div>
        </footer>
    </div>
  );
};

export default App;
