// Claude Code PostToolUse 훅: 방금 수정한 UI 파일에 디자인 토큰 위반이 있으면 바로 알린다.
//
// `npm run lint` 보다 앞단의 피드백이다. 커밋·배포 때가 아니라 수정 직후에 Claude 가 고치게 한다.
// 전체 ESLint 설정(next 규칙 포함)은 무겁고 다른 규칙까지 섞이므로, 여기서는 토큰 규칙만 돌린다.
// 규칙 정의와 적용 범위는 eslint.config.mjs 와 같은 eslint-rules/design-tokens.mjs 를 쓴다.
//
// 종료 코드 2 + stderr: Claude 에게 위반 내용을 돌려준다(수정은 이미 반영된 상태).
// 그 밖의 오류(파싱 실패 등)는 조용히 넘긴다. 본 검사는 npm run lint 와 CI 가 한다.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// 훅은 세션 루트가 상위 폴더일 때도 돌 수 있어서, 이 파일 위치(.claude/hooks/)에서 프로젝트를 찾는다.
const projectDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);

let input;
try {
  input = JSON.parse(readFileSync(0, "utf8"));
} catch {
  process.exit(0);
}

const filePath = input?.tool_input?.file_path;
if (!filePath) process.exit(0);

const rel = path
  .relative(projectDir, path.resolve(input?.cwd ?? projectDir, filePath))
  .split(path.sep)
  .join("/");
if (
  !/^(app|components|providers)\/.+\.tsx?$/.test(rel) ||
  rel.startsWith("app/generated/")
)
  process.exit(0);

try {
  const requireFromProject = createRequire(
    path.join(projectDir, "package.json"),
  );
  const load = (name) =>
    import(pathToFileURL(requireFromProject.resolve(name)).href);
  const { ESLint } = await load("eslint");
  const tsParser = (await load("@typescript-eslint/parser")).default;
  const { designTokenFiles, designTokenIgnores, designTokenRestrictions } =
    await import(
      pathToFileURL(path.join(projectDir, "eslint-rules/design-tokens.mjs"))
        .href
    );

  const eslint = new ESLint({
    cwd: projectDir,
    overrideConfigFile: true,
    overrideConfig: [
      {
        files: designTokenFiles,
        ignores: designTokenIgnores,
        languageOptions: {
          parser: tsParser,
          parserOptions: { ecmaFeatures: { jsx: true } },
        },
        rules: {
          "no-restricted-syntax": ["error", ...designTokenRestrictions],
        },
      },
    ],
  });

  const [result] = await eslint.lintText(
    readFileSync(path.join(projectDir, rel), "utf8"),
    { filePath: rel },
  );
  const violations = (result?.messages ?? []).filter(
    (m) => m.ruleId === "no-restricted-syntax",
  );
  if (violations.length === 0) process.exit(0);

  const lines = violations.map(
    (m) => `  ${rel}:${m.line}:${m.column} ${m.message}`,
  );
  process.stderr.write(
    `디자인 토큰 규칙 위반 ${violations.length}건. 토큰 이름으로 고쳐라(docs/design-tokens.md).\n${lines.join("\n")}\n`,
  );
  process.exit(2);
} catch {
  process.exit(0);
}
