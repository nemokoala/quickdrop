# NemoDrop 디자인 토큰

NemoDrop 의 화면은 모두 디자인 토큰으로만 그린다. 색·반경·그림자·글자 크기·움직임은 CSS 변수로 정의하고,
Tailwind CSS 4 의 `@theme` 으로 유틸리티 이름에 연결한다. 컴포넌트 코드에는 `#2a55e0` 같은 값이 없다.

Tailwind 에 드러나는 이름은 **shadcn/ui 와 같다**(`bg-primary`, `text-muted-foreground`, `rounded-md`, `text-sm`).
그래서 shadcn 컴포넌트를 들여와도 고칠 것 없이 이 프로젝트의 토큰으로 그려진다.

## 공통 UI 업데이트

[Nemo UI Storybook](https://storybook.nemokoala.com)에서 해당 서비스와 라이트·다크 모드를 선택한다. 원본은 [nemo-ui](https://github.com/nemokoala/nemo-ui)의 `src/components/ui`와 `src/themes`에 있다. 공통 컴포넌트의 동작과 테마별 스타일은 원본에서 고치고 스토리도 함께 갱신한다.

- `npm run ui:update`로 GitHub main의 한 커밋에서 이 서비스에 필요한 파일만 받는다. 로컬 원본을 시험할 때는 `npm run ui:update -- --from <nemo-ui 경로>`를 실행한다.
- `npm run ui:check`로 네트워크 없이 `nemo-ui.lock.json`과의 일치를 확인한다. 로컬 수정이 있으면 업데이트가 중단된다. 변경 내용을 검토하고 공통 수정은 원본으로 옮긴다.
- `styles/nemo.css`와 `components/ui/appearance.ts`는 해당 서비스의 공통 테마다. 앱의 Tailwind 매핑과 `lib/utils.ts`의 클래스 병합은 서비스에서 관리한다. Radix는 공통 컴포넌트가 `radix-ui` 패키지에서 직접 가져온다.
- 업데이트 후 변경 내역, 타입, 린트, 주요 화면의 라이트·다크와 키보드 조작을 확인한다. 관리 파일과 잠금 파일을 함께 반영한다.

Button, Input, Textarea, Card, Badge, Dialog, Tabs, Toaster(sonner)를 동기화한다(목록은 `nemo-ui.lock.json`). 코드 입력과 파일 전송은 이 저장소에서 관리한다. 공통 토큰 `styles/nemo.css`는 `app/globals.css`가 Tailwind·플러그인 다음, 앱 전용 토큰(`styles/tokens/*`)보다 앞에서 한 번만 불러온다.

- **공통과 앱 전용의 경계.** `styles/nemo.css`는 세 서비스가 같은 이름으로 쓰는 계층을 담는다: Button·Input·Textarea·Card가 읽는 `--ref-*` 원시 값, `--sys-color-*`·`--sys-radius-*`·`--sys-shadow-*`·`--sys-text-{body,label,caption}`(와 `-leading`)·`--sys-motion-fast`, 그리고 `--comp-control-*`·`--comp-focus-*`·`--comp-button-*`·`--comp-field-*`·`--comp-textarea-*`·`--comp-panel-*`·`--comp-card-*`. 값은 NemoDrop 고유값(코발트, 버튼 13px·600, 입력 48px, 카드 16px)이다.
- `styles/tokens/*`에는 NemoDrop에만 있는 것을 둔다: 글꼴(`--ref-font-plex-*`, `--sys-font-*`), `--sys-text-{display,title,heading,micro}`, `--sys-motion-{base,slow}`·`--sys-ease-*`, `inverse`·`backdrop`·`*-soft`·`scrim`·`qr` 색, 코드 칸·모서리·드롭존·아이콘 타일·브랜드 띠·헤더·QR 치수. 공통 쪽에 같은 이름이 생기면 로컬 정의를 지운다(같은 값을 두 곳에서 관리하지 않는다).
- `globals.css`의 `@theme inline`은 공통 의미 토큰을 Tailwind 이름으로만 연결한다(`--color-input: var(--sys-color-input)`, `--text-sm--line-height: var(--sys-text-label-leading)` 등). 값은 쓰지 않는다.
- 공통 컴포넌트는 `font-(--comp-button-font-weight)`·`shadow-(--comp-card-shadow)`·`ring-(length:--comp-focus-ring-width)` 같은 CSS 변수 클래스를 쓴다. 포커스 링 오프셋 두께만 `ring-offset-[length:var(--comp-focus-ring-offset)]`로 쓴다. tailwind-merge 기본 설정은 `ring-offset-(length:…)`를 색으로 읽어 오프셋 색과 충돌시켜 지우기 때문이다. [`lib/utils.test.ts`](../lib/utils.test.ts)가 Button 모든 변형·크기에서 공통 클래스가 `cn` 병합 뒤에도 남는지, 앱의 `className` 덮어쓰기가 통하는지 확인한다.

## 콘셉트 — 네모(Nemo)

서비스 이름의 "네모"를 시각 언어로 삼았다. 장식도 네모 조각으로만 만들고, 글자 뒤에는 깔지 않는다(본문은 카드 위에 둔다).

| 모티프 | 쓰인 곳 |
| --- | --- |
| **네모 칸 하나 = 숫자 하나** (`CodeCells`, `InputOTPSlot`) | 공유 코드 표시·입력, 404 |
| **뷰파인더 모서리** (`corner-frame`) | 업로드 드롭존, QR 코드 |
| **확장자 타일** (`FileTypeTile`) | 업로드·다운로드 파일 목록 |
| **브랜드 띠** (`NemoBackdrop`) — 화면 위쪽을 `backdrop` 색 면 하나로 덮고, 아래 변은 직선으로 끊지 않고 배경으로 녹인다(`band-fade`, `--comp-band-fade`). 무늬·조각은 얹지 않는다 | 홈은 소개까지 덮는 넓은 띠, 나머지 화면은 헤더 높이의 띠(`PageShell` 기본값) |
| **코드 여섯 칸 데모** (`HeroCodeDemo`) — `CodeCells` 가 한 자리씩 채워졌다 비워진다. 움직임을 줄인 사용자에게는 멈춘 코드 | 홈 소개 |
| **5×5 네모판 그림** — 기능마다 네모 조각으로 그린 작은 그림(코드 여섯 칸, QR 모서리, 옅어지는 네모, 쌓이는 네모) | 홈 기능 소개 |
| **앱 아이콘** — 모눈 위 문서 한 장 + 보내기(↑ cobalt)·받기(↓ mint) 화살표. 앱의 공유하기·가져오기 탭과 같은 방향 | [`app/icon.svg`](../app/icon.svg) (파비콘·헤더 로고), [`app/apple-icon.png`](../app/apple-icon.png) (iOS, 꽉 찬 사각형) |

브랜드 색은 기존 앱 아이콘의 그라디언트(청록 → 파랑 → 남색)에서 가져왔다.
파랑(Cobalt)은 주요 행동 하나에만(`primary`), 청록(Mint)은 완료·성공에만(`success`) 쓴다.

### 하지 않는 것

흔한 템플릿(AI 생성 랜딩 페이지) 인상을 주는 장식은 쓰지 않는다. 2026-12-01 에 걷어냈다.
화면이 너무 비어 보여 2026-12-02 에 네모 모티프(위 표)로 다시 채웠다. 장식이 필요하면 아래 것을 되살리지 말고 네모 조각으로 만든다.

- 배경 모눈 선·흐린 발광(glow), 배경에 흩뿌리거나 띄운 네모 → 배경은 `NemoBackdrop`(색 면 하나)만 쓴다
- 깜빡이는 점이 달린 알약 배지(eyebrow), 제목 일부만 브랜드 색으로 칠하기
- 아이콘 타일을 얹은 2×2 기능 카드, 반투명 블러 카드 → 홈 기능 소개는 큰 네모 하나를 십자로 나눈 네 칸에 5×5 네모판 그림을 둔다(`dl`)
- 브랜드 색으로 번지는 버튼 그림자, 아래로 넓게 퍼지는 카드 그림자
- 영문 대문자 + 넓은 자간의 작은 제목(`uppercase tracking-[0.14em]`)
- 제목의 강한 자간 축소(-0.04em)

## 3계층 구조

```mermaid
flowchart LR
  ref["Reference<br/><code>--ref-*</code><br/>원시 값"]
  sys["System<br/><code>--sys-*</code><br/>역할 · 테마"]
  comp["Component<br/><code>--comp-*</code><br/>컴포넌트 치수"]
  tw["Tailwind @theme<br/>shadcn 이름<br/><code>bg-primary</code> · <code>text-sm</code>"]
  ui["컴포넌트"]

  ref --> sys --> comp
  sys --> tw --> ui
  comp --> ui
```

| 계층 | 접두어 | 이름이 말하는 것 | 예 | 파일 |
| --- | --- | --- | --- | --- |
| Reference | `--ref-` | 어떤 **값**인가 | `--ref-cobalt-600`, `--ref-radius-10` | [`styles/tokens/reference.css`](../styles/tokens/reference.css) |
| System | `--sys-` | 무엇에 **쓰는가** | `--sys-color-primary`, `--sys-radius-control` | [`styles/tokens/system.css`](../styles/tokens/system.css) |
| Component | `--comp-` | 어느 **컴포넌트**의 치수인가 | `--comp-code-cell-size`, `--comp-control-h-md` | [`styles/tokens/component.css`](../styles/tokens/component.css) |

공통 컴포넌트(Button·Input·Textarea·Card)가 쓰는 세 계층의 공통 부분은 [`styles/nemo.css`](../styles/nemo.css)(nemo-ui 관리, 직접 수정 금지)에 있고, 위 세 파일은 NemoDrop 전용 토큰만 더한다.

규칙은 하나다. **아래 계층만 참조한다.** 컴포넌트는 `--ref-*` 를 직접 쓰지 않고(lint 가 막는다), 테마는 System 계층에서만 갈라진다.
그래서 다크 모드를 추가할 때 컴포넌트 코드는 한 줄도 바뀌지 않았다.

## 이름 짓는 법

- **색은 shadcn 이름이 곧 역할 이름이다.** `--sys-color-primary` ↔ `bg-primary` 처럼 System 토큰과 Tailwind 이름이 같다.
- **짝 이름도 shadcn 방식으로 짓는다.**
  - `X` 위에 얹는 글자: `X-foreground` (`bg-primary text-primary-foreground`)
  - 옅은 배경과 그 위 글자: `X-soft`, `X-soft-foreground` (`bg-success-soft text-success-soft-foreground`)
  - 눌렀을 때 진해지는 색: `X-hover`
- **`accent` 는 브랜드 색이 아니다.** shadcn 관례대로 hover 때 깔리는 옅은 면이다. 브랜드 파랑은 `primary` 다.
  imagen 등 다른 shadcn 프로젝트와 뜻이 같다.
- **크기는 역할 이름을 System 에, 표준 단계 이름을 Tailwind 에 둔다.** `--sys-text-label` 은 `text-sm`,
  `--sys-radius-control` 은 `rounded-md` 로 연결한다. 역할은 [`system.css`](../styles/tokens/system.css) 와 아래 표에 남는다.

## System 토큰

### 색

★ 는 shadcn 기본에 없어 이 프로젝트에서 더한 이름이다.

| 토큰 (`--sys-color-*`) | Tailwind | 라이트 | 다크 | 용도 |
| --- | --- | --- | --- | --- |
| `background` | `bg-background` | ink-50 | ink-1000 | 페이지 바탕 |
| `foreground` | `text-foreground` (`card-`·`popover-`·`accent-`·`secondary-foreground` 도 이 값) | ink-950 | ink-50 | 본문 |
| `card` | `bg-card` | ink-0 | ink-925 | 패널·타일 |
| `popover` | `bg-popover` | ink-0 | ink-900 | 대화상자·토스트 |
| `muted` | `bg-muted`, `bg-secondary` | ink-50 | ink-950 | 우묵한 면(입력칸, 트랙), 보조 버튼 |
| `muted-foreground` | `text-muted-foreground` | ink-600 | ink-400 | 보조 설명 |
| `subtle-foreground` ★ | `text-subtle-foreground` | ink-500 | ink-500 | 캡션·비활성 |
| `accent` | `bg-accent` | ink-100 | ink-850 | hover 면 |
| `border` | `border-border`, `border-input` | ink-200 | ink-800 | 기본 테두리 |
| `border-subtle` ★ / `border-strong` ★ | `border-border-subtle` / `-strong` | ink-150 / 300 | ink-850 / 700 | 구분선 / 강조 테두리 |
| `primary` (`-hover` ★) | `bg-primary` | cobalt-600 | cobalt-500 | 주요 행동 |
| `primary-foreground` | `text-primary-foreground` | ink-0 | ink-0 | primary 위 글자 |
| `primary-soft` ★ (`-hover`) | `bg-primary-soft` | cobalt-50 | cobalt-500 16% | 선택·강조 배경 |
| `primary-soft-foreground` ★ | `text-primary-soft-foreground` | cobalt-700 | cobalt-300 | soft 배경 위 글자, 본문 속 링크 |
| `destructive` (`-foreground`, `-hover` ★) | `bg-destructive` | coral-600 | coral-400 | 삭제·만료·오류 |
| `destructive-soft` ★ (`-foreground`) | `bg-destructive-soft` | coral-50 | coral-500 14% | 오류 배지·안내 |
| `success` ★ (`-soft`, `-soft-foreground`) | `text-success` … | mint-600 | mint-400 | 완료 |
| `warning` ★ (`-soft`) | `text-warning` … | amber-600 | amber-400 | 주의 |
| `inverse` ★ (`-foreground`) | `bg-inverse` | ink-900 | ink-50 | 사진 위 닫기 버튼 |
| `backdrop` ★ | `bg-backdrop` | cobalt-100 | cobalt-500 14% + ink-1000 | 화면 위쪽 브랜드 띠 |
| `ring` | `ring-ring` | cobalt-500 | cobalt-400 | 키보드 포커스 |

색 값은 모두 **OKLCH** 다. 단계마다 명도(L)가 고르게 오르도록 맞춰 두어서, 같은 단계 번호면 색상이 달라도 밝기가 비슷하다.

### 글자 (IBM Plex Sans KR · IBM Plex Mono)

- 본문 `IBM Plex Sans KR`(400·500·600·700), 숫자·코드 `IBM Plex Mono`. 둘 다 `next/font/google` 으로 자체 호스팅한다([`app/layout.tsx`](../app/layout.tsx)).
  한글은 unicode-range 조각으로 나뉘어 화면에 나온 글자만 내려받는다.
- Pretendard 를 쓰지 않는 이유: 영문 글자가 Inter 라서, Geist Mono 와 함께 쓰면 v0·shadcn 데모와 같은 인상이 난다.
- 글꼴 변수(`--font-plex-sans`, `--font-plex-mono`) 클래스는 `<html>` 에 붙인다. `--ref-font-*` 가 `:root` 에서 이 변수를 읽으므로
  `<body>` 에 붙이면 `:root` 에서는 정의되지 않은 변수가 되어 토큰 전체가 무효가 되고 기본 글꼴로 떨어진다.
- 본문은 `word-break: keep-all` 로 어절 단위로 줄을 바꾼다. Plex 한글은 폭이 넓어 글자 단위로 끊으면 "있습니 / 다." 처럼 남는다.
- 고정폭 글꼴은 숫자·영문에만 쓴다. Plex Mono 에는 한글이 없어서 한글이 섞이면 자간이 벌어진다.

| Tailwind | 역할 토큰 | 크기 | 행간 | 용도 |
| --- | --- | --- | --- | --- |
| `text-display` ★ | `--sys-text-display` | 32 → 48px (`clamp`) | 1.2 | 히어로 제목, 404 |
| `text-xl` | `--sys-text-title` | 22px | 1.3 | 페이지 제목 |
| `text-lg` | `--sys-text-heading` | 17px | 1.4 | 카드 제목 |
| `text-base` | `--sys-text-body` | 15px | 1.6 | 본문 |
| `text-sm` | `--sys-text-label` | 13px | 1.4 | 버튼·라벨 |
| `text-xs` | `--sys-text-caption` | 12px | 1.45 | 보조 정보 |
| `text-2xs` ★ | `--sys-text-micro` | 10px | 1.2 | 확장자 타일 |

- 이름은 Tailwind 단계만 빌리고 값은 이 프로젝트 토큰이다. Tailwind 기본값(`text-sm` 14px, `text-base` 16px)과 조금 다르다.
- `text-2xl` 이상은 연결하지 않았다. 쓰면 아무 크기도 나오지 않고 lint 가 막는다.
- 숫자(공유 코드, 용량, 남은 시간)는 `font-mono` + `tabular-nums` 로 자릿수를 맞춘다.

### 반경 · 그림자 · 움직임

| Tailwind | 역할 토큰 | 값 · 쓰는 곳 |
| --- | --- | --- |
| `rounded-xs` / `rounded-sm` | `--sys-radius-xs` / `sm` | 4px / 6px |
| `rounded-md` | `--sys-radius-control` | 10px — 버튼, 입력칸, 코드 칸 |
| `rounded-lg` | `--sys-radius-tile` | 12px — 아이콘 타일 |
| `rounded-xl` | `--sys-radius-panel` | 16px — 패널 |
| `rounded-full` | (Tailwind 고정값) | 알약·원 |
| `shadow-xs` | `--sys-shadow-xs` | 버튼·타일 |
| `shadow-sm` | `--sys-shadow-raised` | 패널 |
| `shadow-md` · `shadow-lg` | `--sys-shadow-overlay` | 팝오버(md)·대화상자(lg). shadcn 이 두 이름을 나눠 쓰므로 둘 다 연결했다 |
| `shadow-brand` ★ | `--sys-shadow-brand` | 주요 버튼의 얇은 그림자 + 윗면 하이라이트 (색이 번지는 빛은 두지 않는다) |
| `duration-(--sys-motion-*)` | `fast` · `base` · `slow` | 120 · 200 · 320ms |
| `ease-standard` ★ · `ease-emphasized` ★ | `--sys-ease-*` | out-quart · 살짝 튀는 spring |

- 그림자는 다크에서 위쪽 안쪽 하이라이트 + 더 짙은 그림자로 바뀐다.
- `shadow-brand` 를 `shadow-primary` 로 짓지 않은 이유: Tailwind 4 에서 `shadow-<색 이름>` 은 그림자 **색** 유틸리티로도 읽혀서 헷갈린다.
- `prefers-reduced-motion: reduce` 이면 `--sys-motion-*` 가 모두 `0ms` 가 된다. 컴포넌트마다 따로 처리하지 않는다.

## Component 토큰

| 토큰 | 값 | 쓰는 곳 |
| --- | --- | --- |
| `--comp-control-h-xs` / `sm` / `md` / `lg` | 28 / 32 / 40 / 48px | 버튼·입력 높이 (`styles/nemo.css`) |
| `--comp-panel-padding` | 20px → 24px (≥640px) | 패널 안쪽 여백 (`styles/nemo.css`) |
| `--comp-button-*` · `--comp-field-*` · `--comp-card-*` · `--comp-focus-*` | 13px·600 버튼, 48px 입력, 카드 16px 등 | 공통 컴포넌트 규격 (`styles/nemo.css`) |
| `--comp-code-cell-size` | `clamp(2rem, 9.5vw, 3.25rem)` | 코드 한 칸 — 320px 폰에서도 6칸이 한 줄에 들어간다 |
| `--comp-code-cell-font` | `clamp(1.125rem, 4.4vw, 1.625rem)` | 코드 숫자 |
| `--comp-corner-length` / `-active` | 18px / 32px | 뷰파인더 모서리 길이 (hover 시 늘어남) |
| `--comp-dropzone-min-h` | 192px → 216px | 드롭존 높이 |
| `--comp-icon-tile` / `-sm` | 40 / 32px | 아이콘·확장자 타일 |
| `--comp-qr-size` | 136px | QR 코드 |

마크업에서는 Tailwind 4 의 CSS 변수 문법으로 쓴다.

```tsx
<div className="size-(--comp-code-cell-size) rounded-(--comp-code-cell-radius) text-(length:--comp-code-cell-font)" />
```

## 시그니처 유틸리티

[`app/globals.css`](../app/globals.css) 에 `@utility` 로 정의했다.

- **`corner-frame`** — `background-image` 8장으로 네 모서리의 ㄱ자만 그린다. DOM 요소를 늘리지 않는다.
  상태는 바깥에서 변수만 바꿔 표현한다.

  ```tsx
  // 평소엔 회색 18px, hover 면 파랑 32px, 파일을 끌어오면 변 길이의 절반까지
  "corner-frame hover:[--corner-color:var(--sys-color-primary)] hover:[--corner-length:var(--comp-corner-length-active)]
   data-[dragging=true]:[--corner-length:50%]"
  ```

  `background-size` 에 transition 을 걸어 두어 모서리가 늘어나는 움직임이 생긴다.

## shadcn 컴포넌트 들여오기

`npx shadcn@latest add <컴포넌트>` 로 받은 코드는 대부분 그대로 이 토큰으로 그려진다.
`bg-popover`, `text-muted-foreground`, `border-input`, `ring-ring`, `rounded-md`, `shadow-md`, `text-sm` 이 모두 연결돼 있다.

받은 뒤 확인할 것:

- **고정 색**: shadcn 이 `text-white` 같은 값을 쓰면 lint 가 막는다. 짝 토큰(`text-destructive-foreground` 등)으로 바꾼다.
- **`dark:` 변형**: shadcn 의 `dark:bg-input/30` 같은 변형은 값이 토큰이라 lint 는 통과한다. 이 프로젝트는 다크도 토큰이 맡으므로
  화면을 보고 필요 없으면 지운다.
- **높이**: shadcn 은 `h-9` 같은 Tailwind 간격을 쓴다. 다른 컨트롤과 맞추려면 `h-(--comp-control-h-md)` 로 바꾼다.
- **CSS 변수 추가**: sidebar·chart 처럼 자체 색 변수를 가진 컴포넌트는 CLI 가 `globals.css` 에 변수를 더할 수 있다. diff 를 확인하고
  `system.css` 로 옮긴다.

## 지키는 규칙

1. **토큰 밖의 값은 클래스가 만들어지지 않는다.** `globals.css` 의 `@theme` 에서 Tailwind 기본 팔레트·반경·그림자·글자 크기를
   `initial` 로 비우고, 쓸 이름만 토큰으로 다시 연결했다. `bg-blue-500`, `rounded-2xl`, `text-3xl` 은 아무 스타일도 내지 않는다.
   비워 두는 것만으로 못 막는 것은 lint 가 막는다. 아래 [강제](#강제-규칙-하나-세-곳) 참고.
2. **새 토큰은 아래에서 위로 추가한다.** 필요한 원시 값이 없으면 `reference.css` → 역할 이름을 `system.css` (라이트·다크 둘 다) →
   Tailwind 이름이 필요하면 `globals.css` 의 `@theme inline`. 색 이름은 위 [이름 짓는 법](#이름-짓는-법)을 따른다.
3. **표준에 없는 크기·그림자·움직임 이름을 더하면 [`lib/utils.ts`](../lib/utils.ts) 에도 적는다.** `tailwind-merge` 는 CSS 를 읽지 못한다.
   `text-sm`·`rounded-md` 같은 표준 단계는 원래 알지만, `text-display` 는 알려 주지 않으면 색으로 오인해 `text-foreground` 와
   충돌한다고 보고 지워 버린다.
4. **테마는 `next-themes` 가 `<html class="dark">` 를 붙이는 것으로 끝난다.** 컴포넌트에 `dark:` 변형은 아이콘 전환 한 곳에만 있다.

## 강제: 규칙 하나, 세 곳

테마를 비워 두면 `bg-blue-500` 은 "오류 없이 아무 색도 안 나는" 클래스가 된다. 화면이 조용히 깨지고, 임의 값(`bg-[#1677ff]`,
`text-[13px]`)이나 원시 토큰 직접 참조(`bg-(--ref-cobalt-600)`)는 비워 두는 것과 상관없이 그대로 동작한다.
그래서 ESLint 규칙 하나([`eslint-rules/design-tokens.mjs`](../eslint-rules/design-tokens.mjs))로 이름을 짚어 준다.

| 단계 | 언제 | 하는 일 | 위치 |
| --- | --- | --- | --- |
| 1. 코딩 도구 훅 | 파일을 고친 직후 | 방금 고친 파일만 토큰 규칙과 공통 컴포넌트 규칙으로 검사해 위반을 모델에게 돌려준다. 3초 안팎 | Claude Code `.claude/settings.json`, Codex `.codex/hooks.json`, Antigravity CLI `.agents/hooks.json` 의 `PostToolUse` → [`check-ui.mjs`](../.agent-kit/common/presets/frontend/hooks/check-ui.mjs)(agent-kit 공통본) |
| 2. `npm run lint` | 개발 중 | 전체 ESLint 에 같은 규칙이 들어 있다 | [`eslint.config.mjs`](../eslint.config.mjs) |
| 3. CI | `main` 푸시 → 배포 | 빌드 전에 lint 가 실패하면 배포를 멈춘다 | `.github/workflows/deploy.yml` 의 `Lint` |

- 적용 범위는 `app/`, `components/`, `providers/` 의 `.ts`·`.tsx` 이고, Prisma 가 만든 `app/generated/` 는 뺀다.
- 기본 `no-restricted-syntax` 에 셀렉터를 넘기는 방식이라 새 의존성이 없다. 클래스 문자열은 JSX 속성·`cn()`·`cva()`·상수 모두
  문자열 리터럴이나 템플릿 조각이라 `Literal` 과 `TemplateElement` 두 노드만 본다.
- 훅은 수정을 되돌리지 않는다(PostToolUse). 검사 자체가 실패하면(파싱 오류 등) 조용히 넘기고 lint·CI 에 맡긴다.
- 훅은 quickdrop 폴더를 루트로 연 Claude Code 세션에서만 켜진다(`.claude/settings.json` 이 그 루트에서 읽힌다).
- pre-commit 훅은 두지 않았다. husky·lint-staged 의존성이 늘어나는 데 비해 CI 가 마지막에 같은 규칙으로 막는다.

### 잡는 것

| 종류 | 예 |
| --- | --- |
| Tailwind 팔레트 색 (변형·투명도 포함, `white`·`black` 포함) | `bg-blue-500`, `hover:bg-red-500/30`, `dark:text-emerald-400`, `text-white` |
| 토큰에 연결하지 않은 크기 단계 | `text-3xl`, `md:text-2xl`, `rounded-2xl`, `rounded-t-3xl`, `shadow-xl`, `shadow-2xs` |
| 임의 색 값 | `bg-[#1677ff]`, `text-[oklch(…)]` |
| 임의 글자 크기·반경·그림자 | `text-[13px]`, `text-[length:0.8rem]`, `rounded-[7px]`, `shadow-[0_1px_2px_…]` |
| 원시 토큰 직접 참조 (`style` 문자열 포함) | `bg-(--ref-cobalt-600)`, `style={{ color: "var(--ref-ink-500)" }}` |

### 잡지 않는 것

| 예 | 이유 |
| --- | --- |
| `text-2xs`~`text-xl`, `text-display`, `rounded-xs`~`rounded-xl`, `shadow-xs`~`shadow-lg`, `shadow-brand` | 토큰으로 연결한 이름이다 |
| `rounded-full`, `shadow-none`, `bg-transparent`, `text-current` | 테마와 무관한 고정 값이다 |
| `drop-shadow-xl`, `inset-shadow-sm` | 비우지 않은 다른 테마 값이다. `shadow-xl` 과 헷갈리지 않게 앞에 `-` 가 붙으면 보지 않는다 |
| `rounded-[calc(var(--comp-control-radius)-3px)]` | 토큰을 참조한다 (안쪽 반경 = 바깥 반경 − 여백) |
| `max-h-[85vh]`, `tracking-[0.14em]`, `grid-cols-[…]` | 색·글자 크기·반경·그림자가 아니다 |

### 확인한 것

- 일부러 위반을 넣은 파일로 위 "잡는 것"이 모두 오류로 잡히고 "잡지 않는 것"은 0건인 것을 확인했다(이름 변경 전 19건, 변경 후 12건).
- 훅: 위반 파일은 종료 코드 2와 위반 목록, 깨끗한 파일·`lib/`·다른 프로젝트 파일은 0으로 끝났다. 세션 루트가 상위 폴더여도 동작한다.
- 규칙을 켜자 기존 코드에서 2곳이 걸렸고 토큰으로 바꿨다.
  - 헤더 로고 `rounded-[7px]` → `rounded-sm`. 아이콘 SVG 의 모서리(512px 중 112px)를 28px 로 줄이면 6.1px 라 6px 토큰이 더 가깝다.
  - 히어로 배지 점 `size-2 rounded-[2px]` → `--comp-status-dot` 토큰.
- CI 의 `Lint` 단계는 로컬 `npm run lint` 통과로만 확인했다. 실제 GitHub Actions 실행은 다음 푸시 때 처음 돈다.

## 이름 바꾼 기록 — 자체 이름 → shadcn 이름

처음에는 `canvas`·`surface`·`fg`·`line`·`accent`(파랑) 같은 자체 이름과 `text-label`·`rounded-tile`·`shadow-raised` 같은 역할
클래스를 썼다. 계층 구조는 그대로 두고, Tailwind 에 드러나는 이름만 shadcn·Tailwind 표준으로 바꿨다.

**왜 바꿨나**

- shadcn 컴포넌트를 받을 때마다 `bg-primary`, `text-muted-foreground`, `rounded-md`, `text-sm` 을 전부 다시 써야 했다.
- 같은 개발자의 다른 프로젝트(imagen, shadcn 이름)와 `accent` 의 뜻이 반대였다(그쪽은 hover 회색, 여기는 브랜드 파랑).
- 자체 크기 이름은 `tailwind-merge` 에 하나하나 등록해야 했고, 빠뜨리면 클래스가 조용히 사라졌다.

**무엇이 바뀌었나** (값은 그대로)

| 예전 | 지금 |
| --- | --- |
| `canvas` · `surface` · `surface-overlay` · `surface-sunken` · `surface-hover` | `background` · `card` · `popover` · `muted` · `accent` |
| `fg` · `fg-muted` · `fg-subtle` | `foreground` · `muted-foreground` · `subtle-foreground` |
| `line` · `line-subtle` · `line-strong` | `border` · `border-subtle` · `border-strong` |
| `accent` · `on-accent` · `accent-soft` · `accent-strong` | `primary` · `primary-foreground` · `primary-soft` · `primary-soft-foreground` |
| `danger` · `danger-soft` · `danger-strong` | `destructive` · `destructive-soft` · `destructive-soft-foreground` (버튼 hover 는 `destructive-hover`) |
| `focus` | `ring` |
| `text-micro` · `caption` · `label` · `body` · `heading` · `title` | `text-2xs` · `xs` · `sm` · `base` · `lg` · `xl` |
| `rounded-tile` · `rounded-pill` | `rounded-lg` · `rounded-full` |
| `shadow-raised` · `shadow-overlay` · `shadow-accent` | `shadow-sm` · `shadow-lg` · `shadow-brand` |

**회귀 확인**

- 바꾸기 전에 화면 9가지 상태(홈 보내기·텍스트·받기 탭, 파일 고른 뒤, 공유 결과, 다운로드, 코드 없음, 404, 약관)를 라이트·다크로 열어
  모든 요소의 계산된 스타일 19가지(색·테두리색·그림자·반경·글자 크기·행간·자간·굵기·배경 이미지 등, `::before`·`::after` 포함)를 저장했다.
- 바꾼 뒤 같은 상태를 다시 열어 비교했다. 차이는 한 가지였다.
  - `rounded-pill`(9999px) → `rounded-full`(Tailwind 고정값 `calc(infinity * 1px)`). 둘 다 완전히 둥근 모서리라 화면은 같다.
- 업로드 기록 목록의 구분선 색이 달라 보인 1건은 이름 탓이 아니었다. 비교하는 사이 기록이 1개 → 2개로 늘어
  같은 위치의 항목이 마지막 항목에서 중간 항목이 됐다.
- 확인하지 못한 것: hover·focus·드래그 중 같은 상호작용 상태는 계산값 비교에 넣지 않았다. 클래스 이름은 스크립트로 한 번에 바꿨고,
  예전 이름이 남지 않은 것은 검색으로 확인했다.

## 공통 UI 검사기 관리

- 검사기와 테스트는 Nemo UI의 `scripts/check-ui-overrides.mjs`, `scripts/check-ui-overrides.test.mjs`가 원본이다. 앱별 검사기를 따로 만들거나 관리 파일을 편집하지 않는다. 규칙과 테스트를 원본에서 함께 수정하고 병합한 뒤 `npm run ui:update`로 받는다.
- `npm run ui:check`는 관리 파일 해시와 공통 변수·외형 재정의를 검사한다. 공통 버튼과 필드의 색상, 글꼴, 높이, 내부 여백, 모서리, 그림자는 제공된 옵션으로 정한다. 너비, 정렬, 위치, 바깥 여백은 화면에서 정한다. 제품별 표현을 위해 검사 예외를 추가하지 않는다.
- `npm run test:ui`로 공통 규칙을 검증한다. 편집 훅과 커밋, PR 검사에서 같은 원본을 사용한다. 동적으로 조합한 클래스와 래퍼는 화면 검증과 리뷰에서도 확인한다.
