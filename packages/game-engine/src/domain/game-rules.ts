import type { Card } from "./card.js";
import type { GamePhase } from "./game-state.js";

export function canAcceptCardSelection(
  phase: GamePhase,
): phase is Extract<
  GamePhase,
  { kind: "awaiting-first-card" | "awaiting-second-card" }
> {
  return (
    phase.kind === "awaiting-first-card" ||
    phase.kind === "awaiting-second-card"
  );
}

export function isMatchingPair(firstCard: Card, secondCard: Card): boolean {
  return firstCard.pairId === secondCard.pairId;
}

export function markMatchedCards(
  cards: readonly Card[],
  firstCardId: string,
  secondCardId: string,
): Card[] {
  return cards.map((card) => {
    if (card.id === firstCardId || card.id === secondCardId) {
      return { ...card, isMatched: true };
    }

    return card;
  });
}

export function isGameCompleted(cards: readonly Card[]): boolean {
  return cards.every((card) => card.isMatched);
}

export function isCardFaceUp(card: Card, phase: GamePhase): boolean {
  if (card.isMatched) {
    return true;
  }

  switch (phase.kind) {
    case "awaiting-second-card":
      return phase.firstCardId === card.id;

    case "resolving-mismatch":
      return phase.firstCardId === card.id || phase.secondCardId === card.id;

    default:
      return false;
  }
}
