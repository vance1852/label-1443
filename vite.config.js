import { defineConfig } from "vite";
import { resolve } from "path";
import vue from "@vitejs/plugin-vue";
import UnoCSS from "unocss/vite";
export default defineConfig(function (_a) {
    var mode = _a.mode;
    return ({
        plugins: [vue(), UnoCSS()],
        resolve: {
            alias: {
                "@": resolve(__dirname, "src"),
                "@nexa-ui": resolve(__dirname, "src"),
            },
        },
        build: mode === "lib"
            ? {
                lib: {
                    entry: resolve(__dirname, "src/index.ts"),
                    name: "NexaUI",
                    fileName: function (format) {
                        return format === "es" ? "nexa-ui.js" : "nexa-ui.umd.cjs";
                    },
                },
                rollupOptions: {
                    external: ["vue"],
                    output: {
                        globals: {
                            vue: "Vue",
                        },
                        exports: "named",
                        assetFileNames: function (assetInfo) {
                            if (assetInfo.name === "style.css")
                                return "style.css";
                            return assetInfo.name;
                        },
                    },
                },
            }
            : {},
    });
});
