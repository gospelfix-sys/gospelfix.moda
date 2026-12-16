import type { Metadata } from "next";
import { LayerShell } from "@/components/layer/LayerShell";
import NoticeList from "@/components/notice/NoticeList";
import { getNotices } from "@/lib/notices";

export const metadata: Metadata = {
  title: "공지사항 | 가스펄픽스",
  description: "가스펄픽스의 서비스·결제·정산 관련 공지를 안내드립니다.",
};

export default function NoticePage() {
  return (
    <LayerShell>
      <main className="mx-auto max-w-4xl px-6 pb-20 pt-14 lg:px-10">
        <header className="mb-10 flex flex-col gap-2">
          <h1 className="text-3xl font-black tracking-[-0.03em] text-gf-black sm:text-4xl">
            공지사항
          </h1>
          <p className="text-sm text-gf-gray1">서비스·결제·정산 관련 중요한 소식을 안내드립니다.</p>
        </header>

        <NoticeList notices={getNotices()} />
      </main>
    </LayerShell>
  );
}
