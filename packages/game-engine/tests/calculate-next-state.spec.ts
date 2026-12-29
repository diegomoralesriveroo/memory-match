import { describe, expect, it } from "vitest";
import { createGame } from "../src/domain/create-game.js";
import { calculateNextState } from "../src/domain/calculate-next-state.js";

describe("calculateNextState", () => {
  it("should select the first card", () => {
    const game = createGame(["cat", "dog"]);

    const updatedGame = calculateNextState(game, "card-1");

    expect(updatedGame.phase).toEqual({
      kind: "awaiting-second-card",
      firstCardId: "card-1",
    });

    expect(updatedGame.moves).toBe(0);
    expect(game.phase).toEqual({ kind: "awaiting-first-card" });
  });

  it("should ignore an unknown card ID", () => {
    const game = createGame(["cat", "dog"]);

    expect(calculateNextState(game, "unknown")).toBe(game);
  });

  it("should match two cards belonging to the same pair", () => {
    const game = createGame(["cat", "dog"]);

    const firstSelection = calculateNextState(game, "card-1");
    const secondSelection = calculateNextState(firstSelection, "card-2");

    expect(secondSelection.cards.filter((card) => card.isMatched)).toHaveLength(
      2,
    );
    expect(secondSelection.moves).toBe(1);
    expect(secondSelection.phase).toEqual({ kind: "awaiting-first-card" });
  });

  it("should detect a mismatch", () => {
    const game = createGame(["cat", "dog"]);

    const firstSelection = calculateNextState(game, "card-1");
    const secondSelection = calculateNextState(firstSelection, "card-3");

    expect(secondSelection.moves).toBe(1);
    expect(secondSelection.phase).toEqual({
      kind: "resolving-mismatch",
      firstCardId: "card-1",
      secondCardId: "card-3",
    });
  });

  it("should prevent selecting the same card twice", () => {
    const game = createGame(["cat", "dog"]);
    const firstSelection = calculateNextState(game, "card-1");

    expect(calculateNextState(firstSelection, "card-1")).toBe(firstSelection);
  });

  it("should complete the game when all pairs are matched", () => {
    const game = createGame(["cat"]);
    const firstSelection = calculateNextState(game, "card-1");
    const secondSelection = calculateNextState(firstSelection, "card-2");

    expect(secondSelection.phase).toEqual({ kind: "completed" });
  });

  it("should prevent card selection during a mismatch", () => {
    const game = createGame(["cat", "dog"]);

    const firstSelection = calculateNextState(game, "card-1");
    const mismatchedGame = calculateNextState(firstSelection, "card-3");

    expect(calculateNextState(mismatchedGame, "card-2")).toBe(mismatchedGame);
  });

  it("should prevent selecting an already matched card", () => {
    const game = createGame(["cat", "dog"]);

    const firstSelection = calculateNextState(game, "card-1");
    const matchedGame = calculateNextState(firstSelection, "card-2");

    expect(calculateNextState(matchedGame, "card-1")).toBe(matchedGame);
  });

  it("should prevent card selection after game completion", () => {
    const game = createGame(["cat"]);

    const firstSelection = calculateNextState(game, "card-1");
    const completedGame = calculateNextState(firstSelection, "card-2");

    expect(calculateNextState(completedGame, "card-1")).toBe(completedGame);
  });
});
