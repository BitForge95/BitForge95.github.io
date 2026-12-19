import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders primary portfolio heading and navigation", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: /Charan Sai Guttula/i })
  ).toBeInTheDocument();
  expect(screen.getByRole("navigation", { name: /Primary/i })).toBeInTheDocument();
});
