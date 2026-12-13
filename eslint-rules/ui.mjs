import { createComponentRestrictions } from "../.agent-kit/common/presets/frontend/eslint/component-usage.mjs";
import {
  designTokenFiles,
  designTokenIgnores,
  designTokenRestrictions,
} from "./design-tokens.mjs";

// 화면에서는 기본 요소 대신 공통 컴포넌트를 쓴다. 규칙 원본은 agent-kit 프론트엔드 프리셋.
const components = createComponentRestrictions({
  button: "Button",
  input: "Input",
  textarea: "Textarea",
});

// 뒤쪽 설정이 같은 규칙을 통째로 대체하므로 두 묶음 모두 토큰 규칙을 함께 넣는다.
/** @type {import("eslint").Linter.Config[]} */
export const uiChecks = [
  {
    files: designTokenFiles,
    ignores: designTokenIgnores,
    rules: { "no-restricted-syntax": ["error", ...designTokenRestrictions] },
  },
  {
    files: designTokenFiles,
    // 기본 요소 자체를 구현하는 파일에서는 토큰 검사만 유지한다.
    ignores: [...designTokenIgnores, "components/ui/{input,textarea}.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        ...designTokenRestrictions,
        ...components,
      ],
    },
  },
];
