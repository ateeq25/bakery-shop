import "@testing-library/jest-dom/vitest";

globalThis.IntersectionObserver = class {
  constructor(callback) {
    this.callback = callback;
  }

  observe(element) {
    this.callback([
      {
        isIntersecting: true,
        target: element,
      },
    ]);
  }

  unobserve() {}

  disconnect() {}
};