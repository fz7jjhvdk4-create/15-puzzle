"use client";

import { useGame } from "@/hooks/useGame";
import { Board } from "@/components/Board";
import { GameStats } from "@/components/GameStats";
import { Highscores } from "@/components/Highscores";

export default function Home() {
  const game = useGame();

  if (!game.isClient) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-neutral-500">Laddar...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-4">
      <h1 className="text-2xl font-medium text-neutral-200">15-Pussel</h1>

      <GameStats moves={game.moves} time={game.time} />

      <Board
        board={game.board}
        onTileClick={game.handleMove}
        canMove={game.canMove}
      />

      {game.gameWon && (
        <div className="text-lg text-green-400">
          Grattis! Du klarade det!
        </div>
      )}

      <button
        onClick={game.newGame}
        className="px-5 py-2 rounded bg-neutral-800 text-neutral-300 hover:bg-neutral-700 transition-colors"
      >
        Nytt spel
      </button>

      <div className="mt-6">
        <h2 className="text-sm uppercase tracking-wide text-neutral-500 mb-3 text-center">
          Highscores
        </h2>
        <Highscores scores={game.highscores} formatTime={game.formatTime} />
      </div>
    </main>
  );
}
