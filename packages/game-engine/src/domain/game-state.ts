import { Card } from "./card.js";

export type GamePhase =
  | { kind: "awaiting-first-card" }
  | { kind: "awaiting-second-card"; firstCardId: string }
  | {
      kind: "resolving-mismatch";
      firstCardId: string;
      secondCardId: string;
    }
  | { kind: "completed" };

export interface GameState {
  readonly cards: readonly Card[];
  readonly moves: number;
  readonly phase: GamePhase;
}
