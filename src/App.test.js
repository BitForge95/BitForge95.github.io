import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

beforeEach(() => {
  window.location.hash = "";
  window.scrollTo = jest.fn();
  Element.prototype.scrollIntoView = jest.fn();
});

test("renders typographic index, Open Source section, and monograph navigation", () => {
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
  expect(
    screen.getByRole("heading", { name: /^Open Source$/i })
  ).toBeInTheDocument();
  expect(screen.queryByText(/HackByte 3\.0/i)).not.toBeInTheDocument();

  // Navigate to Aegis-AST via the Background ledger link
  const aegisLinks = screen.getAllByRole("link", { name: /Aegis-AST/i });
  fireEvent.click(aegisLinks[aegisLinks.length - 1]);
  expect(window.location.hash).toBe("#/work/aegis-ast");
  expect(
    screen.getByRole("heading", { level: 1, name: /Aegis-AST/i })
  ).toBeInTheDocument();

  // Jump back to Open Source via TopBar
  fireEvent.click(screen.getByRole("link", { name: "Open Source" }));
  expect(
    screen.getByRole("heading", { level: 1, name: /Charan Sai Guttula/i })
  ).toBeInTheDocument();
});
