/**
 * Global test setup.
 *
 * Loaded by Vitest before every test file. Adds jest-dom matchers (toBeInTheDocument,
 * toHaveAttribute, …) and polyfills `matchMedia`, which framer-motion's
 * `useReducedMotion` reads when component tests render in jsdom.
 */
import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";

// jsdom does not implement matchMedia; framer-motion uses it via useReducedMotion.
// Report `prefers-reduced-motion: reduce` so Reveal/motion components render plain
// elements — content is immediately present and no IntersectionObserver is needed.
if (typeof window !== "undefined" && !window.matchMedia) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: /prefers-reduced-motion/.test(query),
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

// jsdom lacks IntersectionObserver (used by framer-motion's whileInView). Safety net.
if (typeof globalThis !== "undefined" && !("IntersectionObserver" in globalThis)) {
  class MockIntersectionObserver {
    observe = vi.fn();
    unobserve = vi.fn();
    disconnect = vi.fn();
    takeRecords = vi.fn().mockReturnValue([]);
    root = null;
    rootMargin = "";
    thresholds = [];
  }
  globalThis.IntersectionObserver =
    MockIntersectionObserver as unknown as typeof IntersectionObserver;
}
