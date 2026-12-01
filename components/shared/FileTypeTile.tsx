import { cn } from "@/lib/utils";

interface FileTypeTileProps {
  fileName: string;
  className?: string;
}

function getExtension(fileName: string) {
  const dotIndex = fileName.lastIndexOf(".");
  if (dotIndex <= 0 || dotIndex === fileName.length - 1) return "FILE";

  return fileName.slice(dotIndex + 1, dotIndex + 5).toUpperCase();
}

/** 파일 아이콘 대신 확장자를 네모 안에 적는다. */
export default function FileTypeTile({
  fileName,
  className,
}: FileTypeTileProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-(--comp-icon-tile) shrink-0 items-center justify-center rounded-sm bg-muted font-mono text-2xs font-bold tracking-wide text-muted-foreground ring-1 ring-border ring-inset",
        className,
      )}
    >
      {getExtension(fileName)}
    </span>
  );
}
