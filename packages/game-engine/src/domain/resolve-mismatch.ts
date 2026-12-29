import type { GameState } from "./game-state.js";

export function resolveMismatch(game: GameState): GameState {
  if (game.phase.kind !== "resolving-mismatch") {
    return game;
  }

  return {
    ...game,
    phase: { kind: "awaiting-first-card" },
  };
}
