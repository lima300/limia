import { render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button } from "../Button/Button.tsx";
import { Tooltip } from "./Tooltip.tsx";

describe("Tooltip", () => {
  it("renders on the server even when it starts open", () => {
    const html = renderToString(
      <Tooltip content="Saved drafts stay for 30 days" defaultOpen>
        <Button>Save draft</Button>
      </Tooltip>,
    );
    expect(html).toContain("Save draft");
    expect(html).not.toContain("Saved drafts stay");
  });

  it("opens right after mounting when it starts open", async () => {
    render(
      <Tooltip content="Saved drafts stay for 30 days" defaultOpen>
        <Button>Save draft</Button>
      </Tooltip>,
    );
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Saved drafts stay for 30 days");
  });
});
