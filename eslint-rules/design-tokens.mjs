// 디자인 토큰 강제 규칙 (`no-restricted-syntax` 셀렉터 모음).
//
// quickdrop 은 globals.css 의 @theme 에서 Tailwind 기본 색·반경·그림자·글자 크기를 비워 두었다.
// 그래서 `bg-blue-500`, `text-3xl`, `rounded-2xl` 는 오류 없이 "아무 스타일도 내지 않는" 클래스가 된다.
// 화면이 조용히 깨지기 전에 lint 에서 이름을 짚어 준다.
//
// 비워 둔 것만으로는 막지 못하는 것도 여기서 막는다.
// - 임의 값: `bg-[#1677ff]`, `text-[13px]`, `rounded-[7px]`, `shadow-[0_1px_2px_…]`
// - 원시 토큰 직접 참조: `bg-(--ref-cobalt-600)`, `style={{ color: "var(--ref-ink-500)" }}`
//
// 클래스 문자열은 JSX 속성·cn()·cva() 인자·상수 모두 문자열 리터럴이나 템플릿 조각이라
// Literal·TemplateElement 두 노드만 보면 된다. 새 의존성 없이 기본 규칙으로 처리한다.
//
// 막지 않는 것:
// - 토큰을 참조하는 임의 값: `rounded-[calc(var(--comp-control-radius)-3px)]` (안쪽 반경 = 바깥 반경 - 여백)
// - 색·반경·그림자·글자 크기가 아닌 임의 값: `max-h-[85vh]`, `tracking-[0.14em]`, `grid-cols-[…]`
// - 토큰으로 다시 연결한 표준 이름: `text-2xs`~`text-xl`, `rounded-xs`~`rounded-xl`, `shadow-xs`~`shadow-lg`
// - 값이 고정된 유틸리티: `rounded-full`, `rounded-none`, `shadow-none`, `bg-transparent`, `text-current`
// 자세한 기준은 docs/design-tokens.md

// 클래스 경계. `\b` 는 `-` 를 경계로 보므로 `drop-shadow-sm` 의 `shadow-sm` 까지 잡는다.
// 앞뒤에 글자나 `-` 가 붙지 않은 경우만 본다(`md:text-sm`, `text-sm/6` 은 잡는다).
const START = "(?<![\\w-])";
const END = "(?![\\w-])";

const COLOR_UTILITY =
  "(?:bg|text|border|border-[xytrbl]|ring|ring-offset|outline|from|via|to|fill|stroke|shadow|inset-shadow|divide|placeholder|decoration|caret|accent)";

const PALETTE =
  "(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)";

// `rounded-t-`, `rounded-tl-`, `rounded-s-` … 모서리·변 접두어
const ROUNDED = "rounded(?:-(?:[trblse]|tl|tr|br|bl|ss|se|es|ee))?";

// esquery 정규식은 `/` 를 담을 수 없어서 투명도 접미사(`/30`)는 패턴에 넣지 않는다.
// 접두 부분만 맞으면 걸리므로 `bg-red-500/30` 도 잡힌다.
const PALETTE_CLASS = `${START}${COLOR_UTILITY}-(?:${PALETTE}-\\d{2,3}|white|black)${END}`;

// Tailwind 기본 크기 이름 중 이 프로젝트 토큰에 연결하지 않은 단계.
// shadcn 이 쓰는 단계(text-xs~xl, rounded-xs~xl, shadow-xs~lg)는 globals.css 에서 토큰으로 연결해 두었다.
const DEFAULT_SCALE_CLASS = `${START}(?:text-[2-9]xl|${ROUNDED}-[2-4]xl|shadow-(?:2xs|xl|2xl))${END}`;

const ARBITRARY_COLOR = `${START}${COLOR_UTILITY}-\\[(?:#|rgba?\\(|hsla?\\(|oklch\\(|oklab\\(|lab\\(|lch\\(|color\\()`;

// 숫자로 시작하는 임의 크기만 본다. `calc(var(--comp-…))` 처럼 토큰을 참조하면 통과한다.
const ARBITRARY_SCALE = `${START}(?:text-\\[(?:length:)?[\\d.]|${ROUNDED}-\\[[\\d.]|shadow-\\[(?:inset_)?-?[\\d.])`;

const PRIMITIVE_TOKEN = "--ref-";

const PALETTE_MESSAGE =
  "Tailwind 팔레트 색은 비워 두어서 이 클래스는 아무 색도 내지 않는다. 역할 토큰(bg-primary, text-destructive, text-muted-foreground 등 shadcn 이름)을 쓴다. 맞는 역할이 없으면 styles/tokens/system.css 에 먼저 추가한다.";
const DEFAULT_SCALE_MESSAGE =
  "이 크기 단계는 토큰에 연결하지 않아 아무 스타일도 내지 않는다. 연결된 단계(text-2xs~text-xl·text-display, rounded-xs~rounded-xl, shadow-xs~shadow-lg)를 쓴다.";
const ARBITRARY_COLOR_MESSAGE =
  "임의 색 값(bg-[#1677ff] 등) 대신 styles/tokens/ 에 토큰을 정의하고 그 이름을 쓴다.";
const ARBITRARY_SCALE_MESSAGE =
  "임의 글자 크기·반경·그림자(text-[13px], rounded-[7px] 등) 대신 토큰 이름을 쓴다. 컴포넌트 전용 치수가 필요하면 styles/tokens/component.css 에 --comp-* 로 추가하고 rounded-(--comp-…) 처럼 참조한다.";
const PRIMITIVE_MESSAGE =
  "원시 토큰(--ref-*)은 컴포넌트에서 직접 쓰지 않는다. 역할 토큰(--sys-*)이나 그 Tailwind 이름(bg-primary 등)을 쓴다.";

const restrict = (pattern, message) => [
  { selector: `Literal[value=/${pattern}/]`, message },
  { selector: `TemplateElement[value.raw=/${pattern}/]`, message },
];

/** `no-restricted-syntax` 에 그대로 넘기는 항목 목록 */
export const designTokenRestrictions = [
  ...restrict(PALETTE_CLASS, PALETTE_MESSAGE),
  ...restrict(DEFAULT_SCALE_CLASS, DEFAULT_SCALE_MESSAGE),
  ...restrict(ARBITRARY_COLOR, ARBITRARY_COLOR_MESSAGE),
  ...restrict(ARBITRARY_SCALE, ARBITRARY_SCALE_MESSAGE),
  ...restrict(PRIMITIVE_TOKEN, PRIMITIVE_MESSAGE),
];

/** 규칙을 거는 파일. Claude Code 훅도 같은 범위를 쓴다. */
export const designTokenFiles = [
  "app/**/*.{ts,tsx}",
  "components/**/*.{ts,tsx}",
  "providers/**/*.{ts,tsx}",
];
export const designTokenIgnores = ["app/generated/**"];
