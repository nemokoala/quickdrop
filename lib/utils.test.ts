import { describe, expect, test } from "vitest";
import { buttonVariants, appearance } from "@/components/ui/appearance";
import { cn } from "./utils";

// 공통 UI(nemo-ui)는 --comp-* 를 Tailwind 의 CSS 변수 문법으로 쓴다.
// Button 은 cn(buttonVariants(...)) 으로 클래스를 합치므로, cn(tailwind-merge) 이
// 공통 클래스를 다른 속성으로 오인해 지우지 않는지, 앱의 className 덮어쓰기가 통하는지 확인한다.
const variants = [
  "default",
  "secondary",
  "outline",
  "ghost",
  "soft",
  "destructive",
  "link",
  "overlay",
] as const;
const sizes = [
  "default",
  "xs",
  "sm",
  "lg",
  "icon",
  "icon-xs",
  "icon-sm",
  "icon-lg",
] as const;

const focusRing = [
  "focus-visible:ring-(length:--comp-focus-ring-width)",
  "focus-visible:ring-(--comp-focus-ring-color)",
  "focus-visible:ring-offset-[length:var(--comp-focus-ring-offset)]",
  "focus-visible:ring-offset-(--comp-focus-ring-offset-color)",
];

describe("cn · 공통 Button 클래스", () => {
  test("모든 변형·크기에서 포커스 링 두께·색·오프셋 두께·오프셋 색이 남는다", () => {
    for (const variant of variants)
      for (const size of sizes) {
        const merged = cn(buttonVariants({ variant, size })).split(" ");
        for (const c of focusRing)
          expect(merged, `${variant}/${size}`).toContain(c);
      }
  });

  test("기본 크기는 공통 높이·여백·글자 크기·굵기·색 토큰을 쓴다", () => {
    const merged = cn(buttonVariants()).split(" ");
    for (const c of [
      "h-(--comp-control-h-md)",
      "px-(--comp-button-px-md)",
      "text-(length:--comp-button-font-size-md)",
      "font-(--comp-button-font-weight)",
      "bg-(--comp-button-primary-bg)",
      "text-(--comp-button-primary-fg)",
      "shadow-(--comp-button-primary-shadow)",
    ])
      expect(merged).toContain(c);
  });

  test("xs 는 기본 간격·모서리를 자기 값으로 대체한다", () => {
    const merged = cn(buttonVariants({ size: "xs" })).split(" ");
    expect(merged).toContain("gap-1");
    expect(merged).not.toContain("gap-2");
    expect(merged).toContain("rounded-(--comp-control-radius-xs)");
    expect(merged).not.toContain("rounded-(--comp-control-radius)");
  });

  test("앱의 className 덮어쓰기가 공통 값을 대체한다", () => {
    const merged = cn(
      buttonVariants({ className: "w-full font-bold shadow-none h-12" }),
    ).split(" ");
    expect(merged).toEqual(
      expect.arrayContaining(["w-full", "font-bold", "shadow-none", "h-12"]),
    );
    expect(merged).not.toContain("font-(--comp-button-font-weight)");
    expect(merged).not.toContain("shadow-(--comp-button-primary-shadow)");
    expect(merged).not.toContain("h-(--comp-control-h-md)");
    // 포커스 링 오프셋은 덮어쓰기와 무관하게 남는다.
    expect(merged).toContain(
      "focus-visible:ring-offset-[length:var(--comp-focus-ring-offset)]",
    );
  });
});

describe("cn · 공통 입력 클래스", () => {
  test("font-(--weight) 는 font-mono 와 공존한다", () => {
    expect(cn("font-(--comp-button-font-weight)", "font-mono")).toBe(
      "font-(--comp-button-font-weight) font-mono",
    );
  });

  test("text-(length:--x) 와 글자 색은 공존하고 text-sm 은 크기·행간을 대체한다", () => {
    expect(
      cn(
        "text-(length:--comp-button-font-size-md) text-(--comp-button-primary-fg)",
      ).split(" "),
    ).toHaveLength(2);
    // 다운로드 화면 Textarea 의 className="min-h-72 font-mono text-sm"
    const merged = cn(appearance.textarea, "min-h-72 font-mono text-sm");
    expect(merged).not.toMatch(
      /comp-field-font-size|leading-\(|comp-textarea-min-h/,
    );
    expect(merged.split(" ")).toEqual(
      expect.arrayContaining(["min-h-72", "font-mono", "text-sm"]),
    );
  });
});
