import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Footer from "@/components/shared/Footer";

describe("Footer", () => {
  it("renders the Templo name", () => {
    render(<Footer />);
    expect(screen.getByText("Templo")).toBeInTheDocument();
  });

  it("renders nav links to key pages", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: "Temples" })).toHaveAttribute(
      "href",
      "/temples"
    );
    expect(
      screen.getByRole("link", { name: "Find Kula Deivam" })
    ).toHaveAttribute("href", "/ancestral");
    expect(screen.getByRole("link", { name: "Family" })).toHaveAttribute(
      "href",
      "/family"
    );
  });

  it("renders the copyright with current year", () => {
    render(<Footer />);
    const year = new Date().getFullYear().toString();
    expect(screen.getByText(new RegExp(year))).toBeInTheDocument();
  });
});
