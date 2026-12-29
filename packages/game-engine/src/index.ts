export type { Card } from "./domain/card.js";
export type { GameState, GamePhase } from "./domain/game-state.js";
export { createGame } from "./domain/create-game.js";
export { calculateNextState } from "./domain/calculate-next-state.js";
export { resolveMismatch } from "./domain/resolve-mismatch.js";
export {
  canAcceptCardSelection,
  isMatchingPair,
  markMatchedCards,
  isGameCompleted,
  isCardFaceUp,
} from "./domain/game-rules.js";
