import { defineConfig } from "vitest/config";

// TODO: 需要补充完整的 vitest 配置
// 1. Vue 插件
// 2. 测试环境
// 3. 路径别名

export default defineConfig({
  test: {
    include: ["src/**/*.{test,spec}.{js,ts}"],
  },
});
