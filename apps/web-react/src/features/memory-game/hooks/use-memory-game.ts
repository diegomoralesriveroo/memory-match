import { useEffect, useState } from "react";
import {
  createGame,
  calculateNextState,
  resolveMismatch,
} from "@memory-match/game-engine";
import type { GameState } from "@memory-match/game-engine";

export function useMemoryGame(revealDelayMs = 800) {
  const [game, setGame] = useState<GameState | null>(null);
  const phase = game?.phase;

  function startGame(pairIds: readonly string[]) {
    setGame(createGame(pairIds));
  }

  function handleCardSelect(cardId: string) {
    setGame((currentGame) => {
      if (!currentGame) {
        return currentGame;
      }

      return calculateNextState(currentGame, cardId);
    });
  }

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
    }, revealDelayMs);

    return () => clearTimeout(timeoutId);
  }, [phase, revealDelayMs]);

  return {
    game,
    startGame,
    handleCardSelect,
  };
}
