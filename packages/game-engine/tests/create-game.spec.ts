import { describe, expect, it } from "vitest";
import { createGame } from "../src/domain/create-game.js";

describe("createGame", () => {
  it("should create an initial game with two cards per pair", () => {
    const game = createGame(["cat", "dog"]);

    expect(game.cards).toHaveLength(4);
    expect(game.moves).toBe(0);
    expect(game.phase).toEqual({ kind: "awaiting-first-card" });
  });

  it("should assign unique IDs to all cards", () => {
    const game = createGame(["cat", "dog"]);

    const ids = game.cards.map((card) => card.id);

    expect(new Set(ids).size).toBe(game.cards.length);
  });

  it("should initialize all cards as unmatched", () => {
    const game = createGame(["cat", "dog"]);

    expect(game.cards.every((card) => !card.isMatched)).toBe(true);
  });
});
