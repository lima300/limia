import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LimiaProvider } from "../Provider/LimiaProvider.tsx";
import { Link } from "./Link.tsx";

describe("Link", () => {
  it("opens external links in a new tab and says so", () => {
    render(<Link href="https://example.com" external>WCAG overview</Link>);
    const link = screen.getByRole("link", { name: "WCAG overview (opens in a new tab)" });
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("translates built-in text with LimiaProvider", () => {
    render(
      <LimiaProvider locale="pt-BR">
        <Link href="https://example.com" external>Visão geral</Link>
      </LimiaProvider>,
    );
    expect(screen.getByRole("link", { name: "Visão geral (abre em nova aba)" })).toBeTruthy();
  });
});
