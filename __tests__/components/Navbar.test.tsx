import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Navbar from "@/components/shared/Navbar";

describe("Navbar", () => {
  it("renders the Templo brand link", () => {
    render(<Navbar />);
    const brand = screen.getByText("Templo");
    expect(brand.closest("a")).toHaveAttribute("href", "/");
  });

  it("renders desktop nav links", () => {
    render(<Navbar />);
    const temples = screen.getAllByText("Temples");
    expect(temples.some((el) => el.closest("a")?.getAttribute("href") === "/temples")).toBe(true);

    const ancestral = screen.getAllByText("Find Kula Deivam");
    expect(ancestral.some((el) => el.closest("a")?.getAttribute("href") === "/ancestral")).toBe(true);

    const family = screen.getAllByText("Family");
    expect(family.some((el) => el.closest("a")?.getAttribute("href") === "/family")).toBe(true);

    const profile = screen.getAllByText("Profile");
    expect(profile.some((el) => el.closest("a")?.getAttribute("href") === "/profile")).toBe(true);
  });

  it("renders Sign in link", () => {
    render(<Navbar />);
    const signIn = screen.getAllByText("Sign in");
    expect(signIn.some((el) => el.closest("a")?.getAttribute("href") === "/login")).toBe(true);
  });

  it("toggles mobile menu on button click", () => {
    render(<Navbar />);
    const toggle = screen.getByLabelText("Toggle menu");

    // Mobile menu should not be visible initially (links are in desktop nav but mobile menu is hidden)
    const mobileNav = screen.queryByText("Profile")?.closest(".sm\\:hidden");
    // Before clicking, the mobile-only container shouldn't exist
    expect(document.querySelectorAll('[class*="sm:hidden"] a').length).toBe(0);

    fireEvent.click(toggle);

    // After clicking, mobile nav links should appear
    const mobileLinks = document.querySelectorAll('[class*="sm:hidden"] a');
    expect(mobileLinks.length).toBeGreaterThan(0);
  });
});
