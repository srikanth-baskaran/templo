import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Navbar from "@/components/shared/Navbar";

// Mock next/navigation — usePathname returns null in test env without this
vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

describe("Navbar", () => {
  it("renders the Templo brand link", () => {
    render(<Navbar />);
    const brand = screen.getByText("Templo");
    expect(brand.closest("a")).toHaveAttribute("href", "/");
  });

  it("renders desktop nav links", () => {
    render(<Navbar />);

    const temples = screen.getAllByText("Temples");
    expect(
      temples.some((el) => el.closest("a")?.getAttribute("href") === "/temples")
    ).toBe(true);

    const ancestral = screen.getAllByText("Find Kula Deivam");
    expect(
      ancestral.some(
        (el) => el.closest("a")?.getAttribute("href") === "/ancestral"
      )
    ).toBe(true);

    const family = screen.getAllByText("Family");
    expect(
      family.some((el) => el.closest("a")?.getAttribute("href") === "/family")
    ).toBe(true);
  });

  it("renders Sign in and Get started links", () => {
    render(<Navbar />);

    const signIn = screen.getAllByText("Sign in");
    expect(
      signIn.some((el) => el.closest("a")?.getAttribute("href") === "/login")
    ).toBe(true);

    const getStarted = screen.getAllByText("Get started");
    expect(
      getStarted.some(
        (el) => el.closest("a")?.getAttribute("href") === "/register"
      )
    ).toBe(true);
  });

  it("toggles mobile menu on button click", () => {
    render(<Navbar />);

    // Find the mobile menu toggle button
    const toggle = screen.getByRole("button");
    expect(toggle).toBeInTheDocument();

    // Mobile menu hidden by default (sm:hidden containers only rendered after click)
    expect(document.querySelectorAll('[class*="sm:hidden"] a').length).toBe(0);

    // Click to open
    fireEvent.click(toggle);

    // Mobile menu links should appear
    const mobileLinks = document.querySelectorAll('[class*="sm:hidden"] a');
    expect(mobileLinks.length).toBeGreaterThan(0);
  });

  it("closes mobile menu when a link is clicked", () => {
    render(<Navbar />);

    const toggle = screen.getByRole("button");
    fireEvent.click(toggle);

    // Menu should be open
    expect(document.querySelectorAll('[class*="sm:hidden"] a').length).toBeGreaterThan(0);

    // Click a mobile menu link
    const mobileLinks = document.querySelectorAll('[class*="sm:hidden"] a');
    fireEvent.click(mobileLinks[0]);

    // Menu should close
    expect(document.querySelectorAll('[class*="sm:hidden"] a').length).toBe(0);
  });
});
