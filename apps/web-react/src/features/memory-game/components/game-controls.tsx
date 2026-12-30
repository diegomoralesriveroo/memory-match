interface GameControlsProps {
  hasGame: boolean;
  revealDelayMs: number;
  delayDisabled: boolean;
  onStartGame: () => void;
  onRevealDelayChange: (delay: number) => void;
}

export function GameControls({
  hasGame,
  revealDelayMs,
  delayDisabled,
  onStartGame,
  onRevealDelayChange,
}: GameControlsProps) {
  return (
    <div className="flex items-center gap-4">
      <button
        type="button"
        onClick={onStartGame}
        className="rounded-lg bg-blue-600 px-4 py-2 text-white"
      >
        {hasGame ? "New game" : "Start game"}
      </button>

      <label>
        Reveal delay
        <select
          value={revealDelayMs}
          disabled={delayDisabled}
          onChange={(event) => onRevealDelayChange(Number(event.target.value))}
        >
          <option value={500}>0.5 seconds</option>
          <option value={800}>0.8 seconds</option>
          <option value={1500}>1.5 seconds</option>
        </select>
      </label>
    </div>
  );
}
