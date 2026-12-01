import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import {
  designTokenFiles,
  designTokenIgnores,
  designTokenRestrictions,
} from "./eslint-rules/design-tokens.mjs";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // UI 코드는 디자인 토큰만 쓴다. 규칙 정의와 예외 기준은 eslint-rules/design-tokens.mjs
  {
    files: designTokenFiles,
    ignores: designTokenIgnores,
    rules: {
      "no-restricted-syntax": ["error", ...designTokenRestrictions],
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
