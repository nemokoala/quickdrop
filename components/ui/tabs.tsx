"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Tabs as TabsPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

type TabsDirection = "forward" | "backward";

/**
 * 탭을 바꿀 때의 움직임에 쓰는 정보. Radix Tabs 는 직전 값과 탭 순서를 알려 주지 않아 여기서 따로 둔다.
 * - previousValue: 선택 표시가 어느 탭에서 출발할지
 * - direction: 새 내용이 어느 쪽에서 들어올지(뒤쪽 탭으로 가면 오른쪽에서). 사용자가 바꾸기 전에는 없다
 */
type TabsMotion = {
  value: string | undefined;
  previousValue?: string;
  direction?: TabsDirection;
  registerIndicator: (tab: string, node: HTMLElement) => () => void;
  getIndicator: (tab: string) => HTMLElement | undefined;
};

const TabsMotionContext = React.createContext<TabsMotion | null>(null);

function Tabs({
  className,
  value: valueProp,
  defaultValue,
  onValueChange,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  // 직전 값을 알아야 해서 defaultValue 로 쓰더라도 값은 여기서 들고 Radix 에는 늘 value 로 넘긴다.
  const [uncontrolledValue, setUncontrolledValue] =
    React.useState(defaultValue);
  const value = valueProp ?? uncontrolledValue;
  const [change, setChange] = React.useState<{
    previousValue?: string;
    direction?: TabsDirection;
  }>({});
  const indicators = React.useRef(new Map<string, HTMLElement>());

  const registerIndicator = React.useCallback(
    (tab: string, node: HTMLElement) => {
      indicators.current.set(tab, node);
      return () => {
        if (indicators.current.get(tab) === node) {
          indicators.current.delete(tab);
        }
      };
    },
    [],
  );
  const getIndicator = React.useCallback(
    (tab: string) => indicators.current.get(tab),
    [],
  );

  const handleValueChange = (next: string) => {
    const from =
      value === undefined ? undefined : indicators.current.get(value);
    const to = indicators.current.get(next);
    const isBackward =
      from !== undefined &&
      to !== undefined &&
      (from.compareDocumentPosition(to) & Node.DOCUMENT_POSITION_PRECEDING) !==
        0;

    setChange({
      previousValue: value,
      direction: isBackward ? "backward" : "forward",
    });
    if (valueProp === undefined) setUncontrolledValue(next);
    onValueChange?.(next);
  };

  const motion = React.useMemo<TabsMotion>(
    () => ({ value, ...change, registerIndicator, getIndicator }),
    [value, change, registerIndicator, getIndicator],
  );

  return (
    <TabsMotionContext value={motion}>
      <TabsPrimitive.Root
        data-slot="tabs"
        value={value}
        onValueChange={handleValueChange}
        className={cn("flex flex-col gap-2", className)}
        {...props}
      />
    </TabsMotionContext>
  );
}

const tabsListVariants = cva("group/tabs-list isolate flex items-center", {
  variants: {
    variant: {
      /* 바닥이 꺼진 트랙 위에 선택된 칸만 떠오르는 세그먼트 */
      segmented:
        "gap-1 rounded-(--comp-control-radius) bg-muted p-1 ring-1 ring-border-subtle ring-inset",
      /* 밑줄형 — 2단계 선택에 쓴다 */
      line: "gap-5 border-b border-border-subtle",
    },
  },
  defaultVariants: {
    variant: "segmented",
  },
});

function TabsList({
  className,
  variant = "segmented",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  );
}

/**
 * 선택 표시를 직전 탭 자리(from)에 옮겨 두었다가 제자리로 미끄러뜨린다(FLIP).
 * 움직임 자체는 CSS transition(left·right)이 맡으므로 길이·곡선은 토큰을 따르고,
 * prefers-reduced-motion 이면 --sys-motion-* 가 0ms 라 바로 제자리에 놓인다.
 */
function slideIndicator(indicator: HTMLElement, from: DOMRect) {
  const { style } = indicator;
  // 아직 미끄러지는 중이었다면 멈추고 제자리를 잰다.
  style.transition = "none";
  style.left = style.right = "";
  const to = indicator.getBoundingClientRect();

  style.left = `${from.left - to.left}px`;
  style.right = `${to.right - from.right}px`;
  indicator.getBoundingClientRect(); // 출발 자리를 먼저 확정해야 transition 이 걸린다

  style.transition = "";
  style.left = style.right = "";
}

function TabsTrigger({
  className,
  value,
  children,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  const motion = React.useContext(TabsMotionContext);
  const isActive = motion?.value === value;
  const previousValue = motion?.previousValue;
  const registerIndicator = motion?.registerIndicator;
  const getIndicator = motion?.getIndicator;

  const indicatorRef = React.useCallback(
    (node: HTMLSpanElement | null) =>
      node && registerIndicator ? registerIndicator(value, node) : undefined,
    [registerIndicator, value],
  );

  React.useLayoutEffect(() => {
    if (!isActive || previousValue === undefined || previousValue === value) {
      return;
    }
    const indicator = getIndicator?.(value);
    const from = getIndicator?.(previousValue);
    if (indicator && from) {
      slideIndicator(indicator, from.getBoundingClientRect());
    }
  }, [isActive, previousValue, value, getIndicator]);

  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      value={value}
      className={cn(
        "group/tabs-trigger relative inline-flex flex-1 cursor-pointer items-center justify-center gap-2 font-semibold whitespace-nowrap text-subtle-foreground outline-none transition-[color,box-shadow] duration-(--sys-motion-fast)",
        "hover:text-foreground disabled:pointer-events-none disabled:opacity-45",
        "focus-visible:ring-2 focus-visible:ring-ring",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        "data-[state=active]:text-foreground",
        /* segmented */
        "group-data-[variant=segmented]/tabs-list:h-(--comp-control-h-md) group-data-[variant=segmented]/tabs-list:rounded-[calc(var(--comp-control-radius)-3px)] group-data-[variant=segmented]/tabs-list:text-sm",
        /* line */
        "group-data-[variant=line]/tabs-list:flex-none group-data-[variant=line]/tabs-list:pb-2.5 group-data-[variant=line]/tabs-list:text-sm",
        className,
      )}
      {...props}
    >
      {/* 선택 표시. 탭마다 하나씩 두고 선택된 탭의 것만 보인다(보이지 않는 것도 자리는 지켜야 출발점을 잴 수 있다).
          -z-10 + 목록의 isolate 로 목록 바탕 위, 글자 아래에 그린다 — 미끄러지는 동안 옆 탭 글자를 덮지 않는다. */}
      <span
        ref={indicatorRef}
        aria-hidden
        data-slot="tabs-indicator"
        className={cn(
          "pointer-events-none invisible absolute -z-10 transition-[left,right] duration-(--sys-motion-slow) ease-standard group-data-[state=active]/tabs-trigger:visible",
          /* segmented — 떠오른 칸 */
          "group-data-[variant=segmented]/tabs-list:inset-0 group-data-[variant=segmented]/tabs-list:rounded-[calc(var(--comp-control-radius)-3px)] group-data-[variant=segmented]/tabs-list:bg-card group-data-[variant=segmented]/tabs-list:shadow-xs group-data-[variant=segmented]/tabs-list:ring-1 group-data-[variant=segmented]/tabs-list:ring-border",
          /* line — 밑줄 */
          "group-data-[variant=line]/tabs-list:inset-x-0 group-data-[variant=line]/tabs-list:-bottom-px group-data-[variant=line]/tabs-list:h-0.5 group-data-[variant=line]/tabs-list:rounded-full group-data-[variant=line]/tabs-list:bg-primary",
        )}
      />
      {children}
    </TabsPrimitive.Trigger>
  );
}

function TabsContent({
  className,
  value,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  const motion = React.useContext(TabsMotionContext);
  // 들어오는 내용에만 붙인다. 나가는 내용의 animation-name 이 none → enter 로 바뀌면
  // Radix Presence 가 퇴장 애니메이션으로 보고 끝날 때까지 이전 내용을 남겨 둔다(첫 전환 때 깜박임).
  const direction = motion?.value === value ? motion?.direction : undefined;

  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      data-motion={direction}
      value={value}
      className={cn(
        "flex-1 outline-none",
        /* 사용자가 탭을 바꿀 때만 움직인다. 처음 그릴 때와 바깥 탭을 따라 새로 그려질 때는 가만히 있는다 */
        "data-[motion]:animate-in data-[motion]:fade-in data-[motion]:duration-(--sys-motion-base) data-[motion]:ease-standard",
        "data-[motion=forward]:slide-in-from-right-3 data-[motion=backward]:slide-in-from-left-3",
        className,
      )}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
