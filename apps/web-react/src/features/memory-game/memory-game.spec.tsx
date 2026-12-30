import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { MemoryGame } from "./memory-game";

afterEach(cleanup);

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
});
