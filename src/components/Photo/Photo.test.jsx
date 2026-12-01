import { render, screen, fireEvent } from "@testing-library/react";
import Photo from "./Photo";

test("renders a responsive Unsplash image", () => {
  render(<Photo id="photo-123-abc" alt="A cake" sizes="50vw" />);
  const img = screen.getByRole("img", { name: "A cake" });

  expect(img.getAttribute("src")).toContain("images.unsplash.com/photo-123-abc");
  expect(img.getAttribute("srcset")).toContain("400w");
  expect(img).toHaveAttribute("sizes", "50vw");
  expect(img).toHaveAttribute("loading", "lazy");
});

test("loads eagerly when marked as priority", () => {
  render(<Photo id="photo-123-abc" alt="A cake" priority />);
  expect(screen.getByRole("img", { name: "A cake" })).toHaveAttribute(
    "loading",
    "eager"
  );
});

test("shows the fallback when there is no photo id", () => {
  render(<Photo alt="A cake" fallback="🎂" />);
  expect(screen.getByRole("img", { name: "A cake" })).toHaveTextContent("🎂");
});

test("swaps to the fallback if the image fails to load", () => {
  render(<Photo id="photo-bad" alt="A cake" fallback="🎂" />);

  fireEvent.error(screen.getByRole("img", { name: "A cake" }));

  expect(document.querySelector("img")).toBeNull();
  expect(screen.getByRole("img", { name: "A cake" })).toHaveTextContent("🎂");
});