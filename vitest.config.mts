import path from "node:path";
import { defineConfig } from "vitest/config";

// 단위 테스트는 lib/ 의 순수 함수만 다룬다. 화면·API 흐름은 e2e/(Playwright) 가 맡는다.
export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname) },
  },
  test: {
    include: ["lib/**/*.test.ts"],
    environment: "node",
  },
});
