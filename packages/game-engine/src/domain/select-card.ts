import type { GameState } from "./game-state.js";

export function selectCard(game: GameState, cardId: string): GameState {
  if (game.phase.kind !== "awaiting-first-card") {
    return game;
  }

  const card = game.cards.find((card) => card.id === cardId);

  if (!card || card.isMatched) {
    return game;
  }

  return {
    ...game,
    phase: {
      kind: "awaiting-second-card",
      firstCardId: card.id,
    },
  };
}
