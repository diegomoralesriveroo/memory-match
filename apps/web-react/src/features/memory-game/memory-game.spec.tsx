import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { MemoryGame } from "./memory-game";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

beforeEach(() => {
  vi.spyOn(Math, "random").mockReturnValue(0.999);
});

describe("MemoryGame", () => {
  it("should display eight hidden cards when starting a game", async () => {
    const user = userEvent.setup();

    render(<MemoryGame />);

    await user.click(screen.getByRole("button", { name: "Start game" }));

    expect(screen.getAllByRole("button", { name: "Hidden card" })).toHaveLength(
      8,
    );

    expect(screen.getByText("Moves: 0")).toBeInTheDocument();
  });

  it("should reveal a card when selected", async () => {
    const user = userEvent.setup();

    render(<MemoryGame />);

    await user.click(screen.getByRole("button", { name: "Start game" }));

    const cards = screen.getAllByRole("button", { name: "Hidden card" });

    await user.click(cards[0]);

    expect(screen.getByRole("button", { name: "cat" })).toBeVisible();
    expect(screen.getAllByRole("button", { name: "Hidden card" })).toHaveLength(
      7,
    );
    expect(screen.getByText("Moves: 0")).toBeInTheDocument();
  });

  it("should keep matching cards revealed", async () => {
    const user = userEvent.setup();

    render(<MemoryGame />);

    await user.click(screen.getByRole("button", { name: "Start game" }));

    const cards = screen.getAllByRole("button", { name: "Hidden card" });

    await user.click(cards[0]);
    await user.click(cards[1]);

    expect(screen.getAllByRole("button", { name: "cat" })).toHaveLength(2);
    expect(screen.getByText("Moves: 1")).toBeInTheDocument();
  });

  it("should hide mismatched cards after the configured delay", async () => {
    const user = userEvent.setup();

    render(<MemoryGame />);

    await user.selectOptions(
      screen.getByRole("combobox", { name: "Reveal delay" }),
      "500",
    );

    await user.click(screen.getByRole("button", { name: "Start game" }));

    const cards = screen.getAllByRole("button", { name: "Hidden card" });

    await user.click(cards[0]);
    await user.click(cards[2]);

    expect(screen.getByRole("button", { name: "cat" })).toBeVisible();
    expect(screen.getByRole("button", { name: "dog" })).toBeVisible();

    expect(screen.getByText("Moves: 1")).toBeInTheDocument();

    await waitFor(
      () => {
        expect(
          screen.getAllByRole("button", { name: "Hidden card" }),
        ).toHaveLength(8);
      },
      { timeout: 2000 },
    );
  });

  it("should reset the board when starting a new game", async () => {
    const user = userEvent.setup();

    render(<MemoryGame />);

    await user.click(screen.getByRole("button", { name: "Start game" }));

    const cards = screen.getAllByRole("button", { name: "Hidden card" });

    await user.click(cards[0]);
    await user.click(cards[1]);

    await user.click(screen.getByRole("button", { name: "New game" }));

    expect(screen.getAllByRole("button", { name: "Hidden card" })).toHaveLength(
      8,
    );
    expect(screen.getByText("Moves: 0")).toBeInTheDocument();
  });
});
