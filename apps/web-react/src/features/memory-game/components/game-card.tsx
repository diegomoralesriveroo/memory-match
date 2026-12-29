import type { Card } from "@memory-match/game-engine";

interface GameCardProps {
  card: Card;
  faceUp: boolean;
  disabled: boolean;
  onSelect: () => void;
}

export function GameCard({ card, faceUp, disabled, onSelect }: GameCardProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onSelect}
      aria-label={faceUp ? card.pairId : "Hidden card"}
      className="aspect-square rounded-lg border bg-slate-800 p-4 text-xl text-white"
    >
      {faceUp ? card.pairId : "?"}
    </button>
  );
}
