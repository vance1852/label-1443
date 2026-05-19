import { defineConfig } from "vitest/config";
import { resolve } from "path";
import vue from "@vitejs/plugin-vue";
export default defineConfig({
    plugins: [vue()],
    resolve: {
        alias: {
            "@": resolve(__dirname, "src"),
            "@nexa-ui": resolve(__dirname, "src"),
        },
    },
    test: {
        environment: "happy-dom",
        include: ["src/**/*.{test,spec}.{js,ts}"],
        globals: true,
        css: true,
    },
});
