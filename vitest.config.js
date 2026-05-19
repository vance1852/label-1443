import { defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";
export default defineConfig({
    plugins: [vue()],
    resolve: {
        alias: {
            "@": resolve(__dirname, "src"),
            "@nexa-ui": resolve(__dirname, "src"),
        },
    },
    test: {
        include: ["src/**/*.{test,spec}.ts"],
        environment: "happy-dom",
        setupFiles: ["src/test-setup.ts"],
    },
});
