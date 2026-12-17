import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Text } from "../Text/Text.tsx";
import { Heading } from "./Heading.tsx";

describe("Heading", () => {
  it("renders the level as the element and keeps the size separate", () => {
    render(
      <>
        <Heading level={1}>Track</Heading>
        <Heading level={2} size="sm">Filters</Heading>
      </>,
    );
    const h1 = screen.getByRole("heading", { level: 1, name: "Track" });
    const h2 = screen.getByRole("heading", { level: 2, name: "Filters" });
    expect(h1.dataset["size"]).toBe("xl");
    expect(h2.dataset["size"]).toBe("sm");
  });

  it("follows the level by default", () => {
    render(<Heading level={3}>Card</Heading>);
    expect(screen.getByRole("heading", { level: 3 }).dataset["size"]).toBe("md");
  });
});

describe("Text", () => {
  it("is a paragraph by default and can be inline", () => {
    const { container } = render(
      <>
        <Text>Paragraph</Text>
        <Text as="span" size="caption" tone="secondary">Meta</Text>
      </>,
    );
    expect(container.querySelector("p")?.textContent).toBe("Paragraph");
    const span = container.querySelector("span");
    expect(span?.dataset["size"]).toBe("caption");
    expect(span?.dataset["tone"]).toBe("secondary");
  });
});
