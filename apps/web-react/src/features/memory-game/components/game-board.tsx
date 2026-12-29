import {
  isCardFaceUp,
  canAcceptCardSelection,
} from "@memory-match/game-engine";
import type { GameState } from "@memory-match/game-engine";
import { GameCard } from "./game-card";

interface GameBoardProps {
  game: GameState;
  onCardSelect: (cardId: string) => void;
}

export function GameBoard({ game, onCardSelect }: GameBoardProps) {
  const canSelect = canAcceptCardSelection(game.phase);

  return (
    <div className="grid grid-cols-4 gap-3">
      {game.cards.map((card) => {
        const faceUp = isCardFaceUp(card, game.phase);

        return (
          <GameCard
            key={card.id}
            card={card}
            faceUp={faceUp}
            disabled={faceUp || !canSelect}
            onSelect={() => onCardSelect(card.id)}
          />
        );
      })}
    </div>
  );
}
