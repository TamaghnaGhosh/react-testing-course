import { logRoles, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import SearchBar from "./SearchBar";

describe("SearchBar", () => {
  it("renders the input & search button", () => {
    const { container } = render(
      <SearchBar onSearch={vi.fn()} loading={false} />,
    );

    logRoles(container);

    expect(
      screen.getByRole("textbox", {
        name: /github username/i,
      }),
    ).toBeInTheDocument();

    expect(screen.getByRole("button", { name: /search/i })).toBeInTheDocument();
  });
});
