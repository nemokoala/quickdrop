"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Tabs as TabsPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

function Tabs({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      className={cn("flex flex-col gap-2", className)}
      {...props}
    />
  );
}

const tabsListVariants = cva("group/tabs-list flex items-center", {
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

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "relative inline-flex flex-1 cursor-pointer items-center justify-center gap-2 font-semibold whitespace-nowrap text-subtle-foreground outline-none transition-[color,background-color,box-shadow] duration-(--sys-motion-fast)",
        "hover:text-foreground disabled:pointer-events-none disabled:opacity-45",
        "focus-visible:ring-2 focus-visible:ring-ring",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        /* segmented */
        "group-data-[variant=segmented]/tabs-list:h-(--comp-control-h-md) group-data-[variant=segmented]/tabs-list:rounded-[calc(var(--comp-control-radius)-3px)] group-data-[variant=segmented]/tabs-list:text-sm",
        "group-data-[variant=segmented]/tabs-list:data-[state=active]:bg-card group-data-[variant=segmented]/tabs-list:data-[state=active]:text-foreground group-data-[variant=segmented]/tabs-list:data-[state=active]:shadow-xs group-data-[variant=segmented]/tabs-list:data-[state=active]:ring-1 group-data-[variant=segmented]/tabs-list:data-[state=active]:ring-border",
        /* line */
        "group-data-[variant=line]/tabs-list:flex-none group-data-[variant=line]/tabs-list:pb-2.5 group-data-[variant=line]/tabs-list:text-sm",
        "after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:rounded-full after:bg-primary after:opacity-0 after:transition-opacity group-data-[variant=line]/tabs-list:data-[state=active]:text-foreground group-data-[variant=line]/tabs-list:data-[state=active]:after:opacity-100",
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 outline-none", className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
