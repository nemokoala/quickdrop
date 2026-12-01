"use client";

import { useTranslations } from "next-intl";
import { MAX_FILE_SIZE_LABEL } from "@/lib/config";

const FEATURES = ["Code", "Qr", "Expiry", "Size"] as const;
type Feature = (typeof FEATURES)[number];

/** 그림 한 칸의 간격·크기(px). 5×5 칸 안에 네모를 놓아 기능을 그린다. */
const GLYPH_CELL = 6;
const GLYPH_TILE = 5;
const GLYPH_GRID = 5;

/** [열, 행, 색, 불투명도] */
type GlyphTile = [number, number, "primary" | "success", number?];

const GLYPHS: Record<Feature, GlyphTile[]> = {
  // 코드 여섯 자리 = 네모 여섯 칸
  Code: [
    [1, 1, "primary"],
    [2, 1, "primary"],
    [3, 1, "primary"],
    [1, 3, "primary"],
    [2, 3, "primary"],
    [3, 3, "primary"],
  ],
  // QR 의 세 모서리 표식과 점 몇 개
  Qr: [
    [0, 0, "success"],
    [1, 0, "success"],
    [0, 1, "success"],
    [1, 1, "success"],
    [3, 0, "success"],
    [4, 0, "success"],
    [3, 1, "success"],
    [4, 1, "success"],
    [0, 3, "success"],
    [1, 3, "success"],
    [0, 4, "success"],
    [1, 4, "success"],
    [3, 3, "success", 0.55],
    [4, 4, "success", 0.55],
    [2, 2, "success", 0.55],
  ],
  // 시간이 지나며 옅어져 사라지는 네모
  Expiry: [
    [0, 2, "primary", 1],
    [1, 2, "primary", 0.75],
    [2, 2, "primary", 0.5],
    [3, 2, "primary", 0.3],
    [4, 2, "primary", 0.14],
  ],
  // 계단처럼 쌓여 커지는 네모
  Size: [
    [0, 4, "primary"],
    [1, 4, "primary"],
    [1, 3, "primary"],
    [2, 4, "primary"],
    [2, 3, "primary"],
    [2, 2, "primary"],
    [3, 4, "primary"],
    [3, 3, "primary"],
    [3, 2, "primary"],
    [3, 1, "primary"],
    [4, 4, "primary"],
    [4, 3, "primary"],
    [4, 2, "primary"],
    [4, 1, "primary"],
    [4, 0, "success"],
  ],
};

function FeatureGlyph({ feature }: { feature: Feature }) {
  const size = GLYPH_GRID * GLYPH_CELL - (GLYPH_CELL - GLYPH_TILE);

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
    >
      {/* 비어 있는 칸도 옅게 그려 5×5 네모판이 보이게 한다. */}
      {Array.from({ length: GLYPH_GRID * GLYPH_GRID }, (_, i) => (
        <rect
          key={`bg-${i}`}
          x={(i % GLYPH_GRID) * GLYPH_CELL}
          y={Math.floor(i / GLYPH_GRID) * GLYPH_CELL}
          width={GLYPH_TILE}
          height={GLYPH_TILE}
          rx={1}
          className="fill-border-subtle"
        />
      ))}
      {GLYPHS[feature].map(([column, row, tone, opacity]) => (
        <rect
          key={`${column}-${row}`}
          x={column * GLYPH_CELL}
          y={row * GLYPH_CELL}
          width={GLYPH_TILE}
          height={GLYPH_TILE}
          rx={1}
          className={tone === "success" ? "fill-success" : "fill-primary"}
          fillOpacity={opacity}
        />
      ))}
    </svg>
  );
}

/** 기능 네 가지. 큰 네모 하나를 십자로 나눈 네 칸에, 네모 조각으로 그린 그림과 설명을 둔다.
 *  칸 사이 선은 1px 틈(gap-px)으로 비치는 뒤쪽 면이다. */
export default function HomeFeatures() {
  const t = useTranslations("Home");

  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-(--comp-panel-radius) border border-border bg-border-subtle shadow-xs">
      {FEATURES.map((key) => (
        <div
          key={key}
          className="flex flex-col items-center gap-2 bg-card px-3 py-5 text-center sm:px-5"
        >
          <FeatureGlyph feature={key} />
          <dt className="mt-1 text-sm font-semibold">
            {t(`feature${key}Title`, { maxSize: MAX_FILE_SIZE_LABEL })}
          </dt>
          <dd className="text-sm text-balance text-muted-foreground">
            {t(`feature${key}Body`)}
          </dd>
        </div>
      ))}
    </dl>
  );
}
