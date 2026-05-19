import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import UnoCSS from "@unocss/vite";
import { fileURLToPath, URL } from "node:url";
export default defineConfig(function (_a) {
    var mode = _a.mode;
    return ({
        plugins: [vue(), UnoCSS()],
        resolve: {
            alias: {
                "@": fileURLToPath(new URL("./src", import.meta.url)),
                "@nexa-ui": fileURLToPath(new URL("./src", import.meta.url)),
            },
        },
        build: mode === "lib"
            ? {
                lib: {
                    entry: fileURLToPath(new URL("./src/index.ts", import.meta.url)),
                    name: "NexaUI",
                    fileName: function (format) {
                        return format === "es" ? "nexa-ui.js" : "nexa-ui.".concat(format, ".cjs");
                    },
                    formats: ["es", "umd"],
                },
                rollupOptions: {
                    external: ["vue"],
                    output: {
                        globals: {
                            vue: "Vue",
                        },
                        assetFileNames: function (assetInfo) {
                            return assetInfo.name === "style.css" ? "style.css" : assetInfo.name;
                        },
                    },
                },
            }
            : undefined,
    });
});
