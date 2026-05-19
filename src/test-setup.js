import { cleanup } from "@testing-library/vue";
import { afterEach } from "vitest";
afterEach(() => {
    cleanup();
    document.body.innerHTML = "";
    document.head.innerHTML = "";
});
