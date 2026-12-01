"use client";

import {
  CircleCheckIcon,
  InfoIcon,
  Loader2Icon,
  OctagonXIcon,
  TriangleAlertIcon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { Toaster as Sonner, type ToasterProps } from "sonner";

const Toaster = ({ ...props }: ToasterProps) => {
  const { resolvedTheme } = useTheme();

  return (
    <Sonner
      theme={(resolvedTheme ?? "system") as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      style={
        {
          "--normal-bg": "var(--sys-color-popover)",
          "--normal-text": "var(--sys-color-foreground)",
          "--normal-border": "var(--sys-color-border)",
          "--success-bg": "var(--sys-color-popover)",
          "--success-text": "var(--sys-color-success-soft-foreground)",
          "--success-border": "var(--sys-color-border)",
          "--error-bg": "var(--sys-color-popover)",
          "--error-text": "var(--sys-color-destructive-soft-foreground)",
          "--error-border": "var(--sys-color-border)",
          "--border-radius": "var(--sys-radius-tile)",
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
