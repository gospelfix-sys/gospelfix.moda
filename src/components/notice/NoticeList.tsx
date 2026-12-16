import { ChevronDown, Megaphone, Pin } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Notice } from "@/types/notice.types";

interface NoticeListProps {
  notices: Notice[];
}

// 네이티브 details로 펼치므로 JS 없이 서버 컴포넌트로 렌더링된다.
export default function NoticeList({ notices }: NoticeListProps) {
  if (notices.length === 0) {
    return (
      <div className="flex h-64 flex-col items-center justify-center rounded-2xl border border-gf-border bg-gf-white">
        <Megaphone width={32} height={32} className="mb-3 text-gf-gray2" />
        <p className="mb-1 text-lg font-semibold text-gf-black">등록된 공지가 없습니다</p>
        <p className="text-sm text-gf-gray2">새로운 소식이 있으면 이곳에 안내드릴게요.</p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-gf-border overflow-hidden rounded-2xl border border-gf-border bg-gf-white">
      {notices.map((notice) => (
        <li key={notice.id}>
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 transition-colors hover:bg-gf-bg [&::-webkit-details-marker]:hidden">
              {notice.pinned && <Pin width={14} height={14} className="shrink-0 text-gf-orange" />}
              <span className="shrink-0 rounded-full bg-gf-orange-bg px-2.5 py-0.5 text-xs font-bold text-gf-orange">
                {notice.category}
              </span>
              <span
                className={cn(
                  "min-w-0 flex-1 truncate text-sm text-gf-black sm:text-base",
                  notice.pinned ? "font-bold" : "font-semibold",
                )}
              >
                {notice.title}
              </span>
              <time
                dateTime={notice.publishedAt}
                className="hidden shrink-0 text-xs text-gf-gray2 sm:block"
              >
                {notice.publishedAt}
              </time>
              <ChevronDown
                width={18}
                height={18}
                className="shrink-0 text-gf-gray2 transition-transform group-open:rotate-180"
              />
            </summary>
            <div className="space-y-3 border-t border-gf-border bg-gf-white px-5 py-5 text-sm leading-relaxed text-gf-gray1">
              <time dateTime={notice.publishedAt} className="block text-xs text-gf-gray2 sm:hidden">
                {notice.publishedAt}
              </time>
              {notice.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </details>
        </li>
      ))}
    </ul>
  );
}
