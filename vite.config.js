import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import UnoCSS from "unocss/vite";
import { resolve } from "path";
export default defineConfig(({ mode }) => {
    const isLib = mode === "lib";
    return {
        plugins: [vue(), UnoCSS()],
        resolve: {
            alias: {
                "@": resolve(__dirname, "src"),
                "@nexa-ui": resolve(__dirname, "src"),
            },
        },
        ...(isLib
            ? {
                build: {
                    lib: {
                        entry: resolve(__dirname, "src/index.ts"),
                        name: "NexaUI",
                        formats: ["es", "umd"],
                        fileName: (format) => format === "es" ? "nexa-ui.js" : "nexa-ui.umd.cjs",
                    },
                    rollupOptions: {
                        external: ["vue"],
                        output: {
                            globals: {
                                vue: "Vue",
                            },
                        },
                    },
                },
            }
            : {}),
    };
});
