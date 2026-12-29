import { describe, expect, it } from "vitest";
import { isCardFaceUp } from "../src/domain/game-rules.js";

describe("isCardFaceUp", () => {
  const card = {
    id: "card-1",
    pairId: "cat",
    isMatched: false,
  };

  it("should hide an unselected card", () => {
    expect(isCardFaceUp(card, { kind: "awaiting-first-card" })).toBe(false);
  });

  it("should reveal a matched card", () => {
    expect(
      isCardFaceUp(
        { ...card, isMatched: true },
        { kind: "awaiting-first-card" },
      ),
    ).toBe(true);
  });

  it("should reveal the first selected card", () => {
    expect(
      isCardFaceUp(card, {
        kind: "awaiting-second-card",
        firstCardId: "card-1",
      }),
    ).toBe(true);
  });

  it("should reveal a mismatched card", () => {
    expect(
      isCardFaceUp(card, {
        kind: "resolving-mismatch",
        firstCardId: "card-2",
        secondCardId: "card-1",
      }),
    ).toBe(true);
  });
});
