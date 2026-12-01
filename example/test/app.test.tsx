import { afterEach, describe, expect, it } from "vitest";
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MantineProvider } from "@mantine/core";
import App from "../src/App";

afterEach(cleanup);

describe("example form", () => {
  it("restores the default name when the user resets the form", () => {
    render(
      <MantineProvider env="test">
        <App />
      </MantineProvider>,
    );
    const name = screen.getByRole("textbox", { name: "Full name" });
    fireEvent.change(name, { target: { value: "Jane Example" } });
    expect(name).toHaveValue("Jane Example");
    fireEvent.click(screen.getByRole("button", { name: "Reset" }));
    expect(name).toHaveValue("");
  });
});
