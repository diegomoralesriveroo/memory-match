"use client";

import { useEffect, useState } from "react";
import {
  calculateNextState,
  createGame,
  resolveMismatch,
} from "@memory-match/game-engine";
import type { GameState } from "@memory-match/game-engine";
import { GameBoard } from "./components/game-board";

export function MemoryGame() {
  const [game, setGame] = useState<GameState | null>(null);

  const phase = game?.phase;

  useEffect(() => {
    if (phase?.kind !== "resolving-mismatch") {
      return;
    }

    const timeoutId = setTimeout(() => {
      setGame((currentGame) => {
        if (!currentGame || currentGame.phase !== phase) {
          return currentGame;
        }

        return resolveMismatch(currentGame);
      });
    }, 800);

    return () => clearTimeout(timeoutId);
  }, [phase]);

  function startGame() {
    setGame(createGame(["cat", "dog", "bird", "fox"]));
  }

  function handleCardSelect(cardId: string) {
    setGame((currentGame) => {
      if (!currentGame) {
        return currentGame;
      }

      return calculateNextState(currentGame, cardId);
    });
  }

  return (
    <section>
      <button type="button" onClick={startGame}>
        Start game
      </button>

      {game && (
        <div>
          <p>Cards: {game.cards.length}</p>
          <p>Moves: {game.moves}</p>
          <GameBoard game={game} onCardSelect={handleCardSelect} />
        </div>
      )}
    </section>
  );
}
