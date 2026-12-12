import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { Index } from "@/routes/index";

afterEach(cleanup);

function skillsSection() {
  const el = document.getElementById("skills");
  if (!el) throw new Error("skills section not rendered");
  return within(el);
}

describe("Portfolio theme and widgets", () => {
  it("opens in light mode with no terminal widget", () => {
    render(<Index />);

    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(screen.queryByText(/abiha@air-uni/)).toBeNull();
    expect(screen.queryByPlaceholderText(/type a command/i)).toBeNull();
  });

  it("reveals the matching card when a learning-journey milestone is clicked", () => {
    render(<Index />);

    expect(screen.queryByText(/console programs in C\+\+ and Python/i)).toBeNull();
    fireEvent.click(screen.getByRole("tab", { name: /programming basics/i }));
    expect(screen.getByText(/console programs in C\+\+ and Python/i)).toBeInTheDocument();
  });

  it("filters the skill cards by category", () => {
    render(<Index />);

    expect(skillsSection().getByText("HTML5")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Programming" }));

    const skills = skillsSection();
    expect(skills.getByText("C++")).toBeInTheDocument();
    expect(skills.getByText("Python")).toBeInTheDocument();
    expect(skills.queryByText("HTML5")).toBeNull();
  });
});
