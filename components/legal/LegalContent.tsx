import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type LegalSection = {
  title: string;
  body: string[];
};

interface LegalContentProps {
  title: string;
  updatedAt: string;
  sections: LegalSection[];
  backHref?: string;
  backLabel?: string;
  fullPageHref?: string;
  fullPageLabel?: string;
  className?: string;
  scrollable?: boolean;
}

const linkClassName =
  "inline-flex w-fit items-center gap-1.5 rounded-xs text-sm font-semibold text-primary-soft-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring";

export default function LegalContent({
  title,
  updatedAt,
  sections,
  backHref,
  backLabel,
  fullPageHref,
  fullPageLabel,
  className,
  scrollable = false,
}: LegalContentProps) {
  const isPage = Boolean(backHref);

  return (
    <div
      className={cn(
        "flex flex-col gap-8",
        scrollable && "scrollbar-thin max-h-[70vh] overflow-y-auto px-4",
        className,
      )}
    >
      <div className="flex flex-col gap-2">
        {backHref && backLabel && (
          <Link href={backHref} className={cn(linkClassName, "mb-4")}>
            <ArrowLeft className="size-4" />
            {backLabel}
          </Link>
        )}
        <h1 className={cn("font-bold", isPage ? "text-display" : "text-xl")}>
          {title}
        </h1>
        <p className="font-mono text-xs text-subtle-foreground">{updatedAt}</p>
      </div>

      <ol className="flex flex-col gap-7">
        {sections.map((section, index) => (
          <li
            key={section.title}
            className="flex flex-col gap-2.5 border-t border-border-subtle pt-6 first:border-t-0 first:pt-0"
          >
            <h2 className="flex items-baseline gap-3 text-lg font-semibold">
              <span className="font-mono text-xs font-semibold text-primary tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              {section.title}
            </h2>
            {section.body.map((paragraph) => (
              <p
                key={paragraph}
                className={cn(
                  "text-muted-foreground",
                  isPage ? "text-base leading-7" : "text-sm leading-6",
                )}
              >
                {paragraph}
              </p>
            ))}
          </li>
        ))}
      </ol>

      {fullPageHref && fullPageLabel && (
        <Link
          href={fullPageHref}
          target="_blank"
          rel="noreferrer"
          className={linkClassName}
        >
          {fullPageLabel}
          <ArrowUpRight className="size-4" />
        </Link>
      )}
    </div>
  );
}
