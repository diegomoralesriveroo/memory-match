import type { GameState } from "./game-state.js";
import { shuffle } from "./shuffle.js";

export function createGame(
  pairIds: readonly string[],
  random: () => number = Math.random,
): GameState {
  if (pairIds.length === 0) {
    throw new Error("At least one pair is required");
  }

  if (new Set(pairIds).size !== pairIds.length) {
    throw new Error("Pair IDs must be unique");
  }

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

  const shuffledCards = shuffle(cards, random);

  return {
    cards: shuffledCards,
    moves: 0,
    phase: { kind: "awaiting-first-card" },
  };
}
