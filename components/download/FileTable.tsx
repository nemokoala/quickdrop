"use client";

import { useTranslations } from "next-intl";
import { Download } from "lucide-react";
import FileTypeTile from "@/components/shared/FileTypeTile";
import { Button } from "@/components/ui/button";
import { formatBytes } from "@/lib/format";
import type { FileInfo } from "@/types/nemodrop";

interface FileTableProps {
  files: FileInfo[];
}

export default function FileTable({ files }: FileTableProps) {
  const t = useTranslations("Download");

  const handleDownload = (file: FileInfo) => {
    const anchor = document.createElement("a");
    anchor.href = `/api/download/${file.id}`;
    anchor.download = file.originalName;
    anchor.click();
  };

  return (
    <ul className="scrollbar-thin flex max-h-[26rem] flex-col gap-1.5 overflow-y-auto">
      {files.map((file) => (
        <li
          key={file.id}
          className="flex items-center gap-3 rounded-(--comp-control-radius) border border-border-subtle bg-card p-2 pr-2.5 transition-colors hover:border-border"
        >
          <FileTypeTile fileName={file.originalName} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{file.originalName}</p>
            <p className="font-mono text-xs text-subtle-foreground">
              {formatBytes(file.size)}
            </p>
          </div>
          <Button
            variant="soft"
            size="icon-sm"
            onClick={() => handleDownload(file)}
            aria-label={t("downloadFile", { name: file.originalName })}
          >
            <Download />
          </Button>
        </li>
      ))}
    </ul>
  );
}
