"use client";

import { useCallback, useState } from "react";
import { useTranslations } from "next-intl";
import { Files, TextCursorInput } from "lucide-react";
import { toast } from "sonner";
import FileList from "@/components/upload/FileList";
import ShareResult from "@/components/upload/ShareResult";
import TextUploadForm from "@/components/upload/TextUploadForm";
import UploadZone from "@/components/upload/UploadZone";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { clampUploadExpiryMinutes } from "@/lib/upload-expiry";
import { MAX_FILE_SIZE, MAX_FILE_SIZE_LABEL } from "@/lib/config";
import { saveUploadHistory } from "@/lib/upload-history";
import { useHomeSendDraft } from "@/providers/HomeSendDraftProvider";
import { useUpload } from "@/queries/upload/mutations";
import type { UploadResult } from "@/types/nemodrop";

export default function SendTabContent() {
  const t = useTranslations("Send");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const {
    mode,
    setMode,
    files,
    setFiles,
    textTitle,
    setTextTitle,
    textContent,
    setTextContent,
    result,
    setResult,
    expiryMinutes,
    setExpiryMinutes,
    resetDraft,
  } = useHomeSendDraft();
  const {
    uploadFiles,
    uploadText,
    progress,
    isUploading,
    reset: resetUpload,
  } = useUpload();

  const handleFilesSelected = useCallback(
    (newFiles: File[]) => {
      setFiles((prev) => {
        const existing = new Set(
          prev.map((file) => `${file.name}-${file.size}`),
        );
        const deduped = newFiles.filter(
          (file) => !existing.has(`${file.name}-${file.size}`),
        );
        const nextFiles = [...prev, ...deduped];
        const totalSize = nextFiles.reduce((sum, file) => sum + file.size, 0);

        if (totalSize > MAX_FILE_SIZE) {
          toast.error(t("uploadTooLarge", { maxSize: MAX_FILE_SIZE_LABEL }));
          return prev;
        }

        return nextFiles;
      });
    },
    [setFiles, t],
  );

  const handleRemove = useCallback(
    (index: number) => {
      setFiles((prev) => prev.filter((_, fileIndex) => fileIndex !== index));
    },
    [setFiles],
  );

  const handleReset = useCallback(() => {
    resetDraft();
    resetUpload();
    setTermsAccepted(false);
  }, [resetDraft, resetUpload]);

  const handleUpload = useCallback(async () => {
    try {
      let nextResult: UploadResult;

      if (!termsAccepted) {
        toast.error(t("termsRequired"));
        return;
      }

      if (mode === "file") {
        if (files.length === 0) return;
        const totalSize = files.reduce((sum, file) => sum + file.size, 0);
        if (totalSize > MAX_FILE_SIZE) {
          toast.error(t("uploadTooLarge", { maxSize: MAX_FILE_SIZE_LABEL }));
          return;
        }

        nextResult = await uploadFiles(files, expiryMinutes);
      } else {
        if (textContent.trim().length === 0) return;
        nextResult = await uploadText(textContent, textTitle, expiryMinutes);
      }

      saveUploadHistory(nextResult);
      setResult(nextResult);
    } catch (error) {
      if (error instanceof Error && error.message === "UPLOAD_TOO_LARGE") {
        toast.error(t("uploadTooLarge", { maxSize: MAX_FILE_SIZE_LABEL }));
        return;
      }

      toast.error(error instanceof Error ? error.message : t("uploadFailed"));
    }
  }, [
    expiryMinutes,
    files,
    mode,
    t,
    textContent,
    textTitle,
    uploadFiles,
    uploadText,
    setResult,
    termsAccepted,
  ]);

  if (result) {
    return <ShareResult result={result} onReset={handleReset} />;
  }

  return (
    <Tabs
      value={mode}
      onValueChange={(value) => setMode(value as typeof mode)}
      className="gap-5"
    >
      <TabsList variant="line">
        <TabsTrigger value="file" disabled={isUploading}>
          <Files />
          {t("file")}
        </TabsTrigger>
        <TabsTrigger value="text" disabled={isUploading}>
          <TextCursorInput />
          {t("text")}
        </TabsTrigger>
      </TabsList>

      <TabsContent value="file" className="flex flex-col gap-5">
        <UploadZone
          onFilesSelected={handleFilesSelected}
          disabled={isUploading}
          compact={files.length > 0}
        />
        <FileList
          files={files}
          progress={progress}
          isUploading={isUploading}
          expiryMinutes={expiryMinutes}
          termsAccepted={termsAccepted}
          onExpiryChange={(value) =>
            setExpiryMinutes(clampUploadExpiryMinutes(value))
          }
          onTermsAcceptedChange={setTermsAccepted}
          onRemove={handleRemove}
          onUpload={handleUpload}
          onReset={handleReset}
        />
      </TabsContent>

      <TabsContent value="text">
        <TextUploadForm
          title={textTitle}
          content={textContent}
          expiryMinutes={expiryMinutes}
          isUploading={isUploading}
          termsAccepted={termsAccepted}
          onTitleChange={setTextTitle}
          onContentChange={setTextContent}
          onExpiryChange={(value) =>
            setExpiryMinutes(clampUploadExpiryMinutes(value))
          }
          onTermsAcceptedChange={setTermsAccepted}
          onUpload={handleUpload}
          onReset={handleReset}
        />
      </TabsContent>
    </Tabs>
  );
}
