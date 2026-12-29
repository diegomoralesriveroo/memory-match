import { describe, expect, it } from "vitest";
import { createGame } from "../src/domain/create-game.js";
import { calculateNextState } from "../src/domain/calculate-next-state.js";
import { resolveMismatch } from "../src/domain/resolve-mismatch.js";

describe("resolveMismatch", () => {
  it("should reset the game phase after a mismatch", () => {
    const game = createGame(["cat", "dog"]);

    const firstSelection = calculateNextState(game, "card-1");
    const mismatchedGame = calculateNextState(firstSelection, "card-3");

    const updatedGame = resolveMismatch(mismatchedGame);

    expect(updatedGame.phase).toEqual({
      kind: "awaiting-first-card",
    });

    expect(updatedGame.moves).toBe(1);
    expect(updatedGame.cards).toBe(mismatchedGame.cards);
  });

  it("should not change the game if there is no mismatch", () => {
    const game = createGame(["cat", "dog"]);

    expect(resolveMismatch(game)).toBe(game);
  });
});
