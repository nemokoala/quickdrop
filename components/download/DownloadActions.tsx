"use client";

import { useTranslations } from "next-intl";
import { FolderDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DownloadActionsProps {
  code: string;
  fileCount: number;
}

export default function DownloadActions({
  code,
  fileCount,
}: DownloadActionsProps) {
  const t = useTranslations("Download");

  const handleDownloadAll = () => {
    const anchor = document.createElement("a");
    anchor.href = `/api/download-all/${code}`;
    anchor.download = `nemodrop-${code}.zip`;
    anchor.click();
  };

  if (fileCount === 0) return null;

  return (
    <Button onClick={handleDownloadAll} className="w-full" size="lg">
      <FolderDown />
      {t("downloadZip", { count: fileCount })}
    </Button>
  );
}
