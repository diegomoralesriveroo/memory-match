import type { Card } from "@memory-match/game-engine";
import styles from "./game-card.module.css";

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
      data-face-up={faceUp}
      data-matched={card.isMatched}
      className={styles.card}
    >
      <span className={styles.cardInner} aria-hidden="true">
        <span className={`${styles.face} ${styles.back}`}>?</span>

        <span className={`${styles.face} ${styles.front}`}>{card.pairId}</span>
      </span>
    </button>
  );
}
