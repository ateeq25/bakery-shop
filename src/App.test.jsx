import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the bakery name", () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: /sweet crumbs bakery/i })
  ).toBeInTheDocument();
});