import type { GameState } from "./game-state.js";
import {
  canAcceptCardSelection,
  isMatchingPair,
  markMatchedCards,
  isGameCompleted,
} from "./game-rules.js";

export function calculateNextState(game: GameState, cardId: string): GameState {
  const phase = game.phase;

  if (!canAcceptCardSelection(phase)) {
    return game;
  }

  const selectedCard = game.cards.find((card) => card.id === cardId);

  if (!selectedCard || selectedCard.isMatched) {
    return game;
  }

  if (phase.kind === "awaiting-first-card") {
    return {
      ...game,
      phase: {
        kind: "awaiting-second-card",
        firstCardId: selectedCard.id,
      },
    };
  }

  if (phase.firstCardId === selectedCard.id) {
    return game;
  }

  const firstCard = game.cards.find((card) => card.id === phase.firstCardId);

  if (!firstCard) {
    throw new Error("Invalid game state: first selected card not found");
  }

  const moves = game.moves + 1;

  if (!isMatchingPair(firstCard, selectedCard)) {
    return {
      ...game,
      moves,
      phase: {
        kind: "resolving-mismatch",
        firstCardId: firstCard.id,
        secondCardId: selectedCard.id,
      },
    };
  }

  const updatedCards = markMatchedCards(
    game.cards,
    firstCard.id,
    selectedCard.id,
  );

  return {
    ...game,
    cards: updatedCards,
    moves,
    phase: isGameCompleted(updatedCards)
      ? { kind: "completed" }
      : { kind: "awaiting-first-card" },
  };
}
