import type { GameState } from "./game-state.js";

export function createGame(pairIds: readonly string[]): GameState {
  const cards = pairIds.flatMap((pairId, index) => [
    {
      id: `card-${index * 2 + 1}`,
      pairId,
      isMatched: false,
    },
    {
      id: `card-${index * 2 + 2}`,
      pairId,
      isMatched: false,
    },
  ]);

  return {
    cards,
    moves: 0,
    phase: { kind: "awaiting-first-card" },
  };
}
