import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders typographic portfolio index and navigation", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: /Charan Sai Guttula/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("navigation", { name: /Primary/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /Selected Systems/i })
  ).toBeInTheDocument();
});
