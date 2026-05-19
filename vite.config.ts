import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

// TODO: 需要补充完整的 vite 配置
// 1. UnoCSS 插件集成
// 2. 路径别名（@ 和 @nexa-ui）
// 3. 库模式构建配置（build:lib 使用）

export default defineConfig({
  plugins: [vue()],
});
