"use client";

import { useState } from "react";
import { GameBoard } from "./components/game-board";
import { useMemoryGame } from "./hooks/use-memory-game";
import { GameControls } from "./components/game-controls";

export function MemoryGame() {
  //const [game, setGame] = useState<GameState | null>(null);
  const [revealDelayMs, setRevealDelayMs] = useState(800);

  const { game, startGame, handleCardSelect } = useMemoryGame(revealDelayMs);

  return (
    <section className="mx-auto max-w-lg space-y-4 p-6">
      <h1 className="text-2xl font-bold">Memory Match</h1>

      <GameControls
        hasGame={game !== null}
        revealDelayMs={revealDelayMs}
        delayDisabled={game?.phase.kind === "resolving-mismatch"}
        onStartGame={() => startGame(["cat", "dog", "bird", "fox"])}
        onRevealDelayChange={setRevealDelayMs}
      />

      {game && (
        <>
          <p>Moves: {game.moves}</p>

          <GameBoard game={game} onCardSelect={handleCardSelect} />

          <p role="status" className="font-semibold text-green-600">
            {game.phase.kind === "completed"
              ? `You won in ${game.moves} moves!`
              : ""}
          </p>
        </>
      )}
    </section>
  );
}
