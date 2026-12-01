"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import CodeCells from "@/components/shared/CodeCells";

/** 예시 코드. 방문자가 따라 입력해 볼 수 있으므로 실제 세션 코드와 절대 겹치면 안 된다.
 *  lib/code-generator.ts 는 100000~999999 만 만들기 때문에 0 으로 시작하는 코드만 쓴다. */
const SAMPLE_CODES = ["048291", "073026", "015984"];
const CODE_LENGTH = 6;

const TYPE_MS = 240;
const HOLD_MS = 2200;
const CLEAR_MS = 480;

/** 코드 여섯 칸이 한 자리씩 채워졌다 비워지기를 되풀이한다.
 *  "코드 여섯 자리로" 라는 소개 문구를 그림으로 보여 주는 장식이라 스크린 리더에서 뺀다.
 *  입력칸으로 착각하지 않도록 테두리·포커스 표시가 없는 soft 칸을 쓰고, 예시라는 설명을 붙인다.
 *  움직임을 줄이도록 설정한 사용자에게는 다 채워진 코드 하나만 보여 준다. */
export default function HeroCodeDemo() {
  const t = useTranslations("Home");
  const [codeIndex, setCodeIndex] = useState(0);
  const [filled, setFilled] = useState(CODE_LENGTH);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    let timer: ReturnType<typeof setTimeout>;
    let code = 0;
    let count = 0;

    const tick = () => {
      if (count < CODE_LENGTH) {
        count += 1;
        setFilled(count);
        timer = setTimeout(tick, count === CODE_LENGTH ? HOLD_MS : TYPE_MS);
      } else {
        code = (code + 1) % SAMPLE_CODES.length;
        count = 0;
        setCodeIndex(code);
        setFilled(0);
        timer = setTimeout(tick, CLEAR_MS);
      }
    };

    // 첫 화면은 채워진 코드로 시작하고(서버 렌더와 같다), 잠시 뒤 다음 코드부터 움직인다.
    count = CODE_LENGTH;
    timer = setTimeout(tick, HOLD_MS);
    return () => clearTimeout(timer);
  }, []);

  const code = SAMPLE_CODES[codeIndex].slice(0, filled);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none flex flex-col items-center gap-2 select-none"
    >
      <CodeCells code={code} length={CODE_LENGTH} tone="soft" stagger={false} />
      <p className="text-xs text-subtle-foreground">{t("heroCodeCaption")}</p>
    </div>
  );
}
