import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import HomePage from "@/app/(main)/page";

describe("HomePage", () => {
  it("renders the hero headline", () => {
    render(<HomePage />);
    expect(
      screen.getByText(/family has called home/i)
    ).toBeInTheDocument();
  });

  it("renders the Tamil script label", () => {
    render(<HomePage />);
    const matches = screen.getAllByText(/குல தெய்வம்/);
    expect(matches.length).toBeGreaterThanOrEqual(1);
  });

  it("renders primary CTA linking to /ancestral", () => {
    render(<HomePage />);
    const ctas = screen.getAllByRole("link", {
      name: /find your kula deivam/i,
    });
    expect(ctas.length).toBeGreaterThanOrEqual(1);
    expect(ctas[0]).toHaveAttribute("href", "/ancestral");
  });

  it("renders secondary CTA linking to /temples", () => {
    render(<HomePage />);
    const link = screen.getByRole("link", { name: /explore temples/i });
    expect(link).toHaveAttribute("href", "/temples");
  });

  it("renders the Disconnection section with 3 generation cards", () => {
    render(<HomePage />);
    expect(screen.getAllByText(/your grandparents/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/your parents/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("You")).toBeInTheDocument();
  });

  it("renders the What is Kula Deivam section", () => {
    render(<HomePage />);
    expect(
      screen.getByText(/family deity/i)
    ).toBeInTheDocument();
  });

  it("renders 3 steps in How it works section", () => {
    render(<HomePage />);
    expect(screen.getByText("Discover your temple")).toBeInTheDocument();
    expect(screen.getByText("Link your family")).toBeInTheDocument();
    expect(screen.getByText("Preserve the lineage")).toBeInTheDocument();
  });

  it("renders the final CTA section", () => {
    render(<HomePage />);
    expect(
      screen.getByText(/begin your journey home/i)
    ).toBeInTheDocument();
  });
});
