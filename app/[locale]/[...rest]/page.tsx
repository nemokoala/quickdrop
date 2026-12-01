import { notFound } from "next/navigation";

/** 없는 경로도 [locale]/not-found.tsx (디자인한 404) 로 보낸다 */
export default function CatchAllPage() {
  notFound();
}
