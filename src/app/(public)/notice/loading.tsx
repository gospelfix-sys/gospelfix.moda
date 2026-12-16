import { LayerShellLoading } from "@/components/layer/LayerShellLoading";
import { SkeletonRegion } from "@/components/skeletons/SkeletonRegion";
import { Skeleton } from "@/components/ui/skeleton";

// 상단 네비는 실제 LayerShell(LayerShellLoading)을 그대로 재사용한다((public)/loading.tsx와 동일한 관례).
export default function NoticeLoading() {
  return (
    <LayerShellLoading>
      <SkeletonRegion>
        <div className="mx-auto max-w-4xl px-6 pb-20 pt-14 lg:px-10">
          <div className="mb-10 flex flex-col gap-2">
            <Skeleton className="h-10 w-40" />
            <Skeleton className="h-5 w-64" />
          </div>
          <Skeleton className="h-[58px] w-full rounded-2xl" />
        </div>
      </SkeletonRegion>
    </LayerShellLoading>
  );
}
