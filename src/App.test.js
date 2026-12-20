import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  window.location.hash = "";
  window.scrollTo = jest.fn();
  Element.prototype.scrollIntoView = jest.fn();
});

test("renders typographic portfolio index and navigates into and back from monograph", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { level: 1, name: /Charan Sai Guttula/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("navigation", { name: /Primary/i })
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: /Selected Systems/i })
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole("link", { name: /NeuroAlign/i }));
  expect(window.location.hash).toBe("#/work/neuroalign");
  expect(
    screen.getByRole("heading", { level: 1, name: /NeuroAlign/i })
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole("link", { name: "Index" }));
  expect(
    screen.getByRole("heading", { level: 1, name: /Charan Sai Guttula/i })
  ).toBeInTheDocument();
});
