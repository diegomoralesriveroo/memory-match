import { describe, expect, it } from "vitest";
import { createGame } from "../src/domain/create-game.js";
import { selectCard } from "../src/domain/select-card.js";

describe("selectCard", () => {
  it("should select the first card", () => {
    const game = createGame(["cat", "dog"]);

    const updatedGame = selectCard(game, "card-1");

    expect(updatedGame.phase).toEqual({
      kind: "awaiting-second-card",
      firstCardId: "card-1",
    });

    expect(updatedGame.moves).toBe(0);
    expect(game.phase).toEqual({ kind: "awaiting-first-card" });
  });

  it("should ignore an unknown card ID", () => {
    const game = createGame(["cat", "dog"]);

    expect(selectCard(game, "unknown")).toBe(game);
  });
});
