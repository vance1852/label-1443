import { beforeEach, vi } from "vitest";
import { resetIdCounter } from "./composables/useId";

beforeEach(() => {
  vi.clearAllTimers();
  vi.clearAllMocks();
  resetIdCounter();
});
