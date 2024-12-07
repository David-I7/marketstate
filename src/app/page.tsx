import { Suspense } from "react";
import GlobalMetadata from "@/layout/GlobalMetadata";
import TrendingHighlights from "./components/highlights/TrendingHighlights";
import { headers } from "next/headers";
import { validateHomeRequest } from "@/utils/validation";
import DynamicHomeSegment from "./components/DynamicHomeSegment";
import GlobalMetadataSkeleton from "@/components/skeleton/GlobalMetadataSkeleton";
import ContextSkeleton from "@/components/skeleton/ContextSkeleton";
import TestFeatures from "@/test/components/TestFeatures";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Home({ searchParams }: Props) {
  const sParams = await searchParams;
  const h = await headers();
  const UAHeader = h.get("user-agent")!;

  const category = sParams["category"] as unknown;

  const { deviceType, CATEGORY } = validateHomeRequest(UAHeader, category);

  return (
    <div className="md:ml-20">
      <main className="mt-32 mx-auto max-w-[1280px]">
        <Suspense fallback={<GlobalMetadataSkeleton />}>
          <GlobalMetadata />
        </Suspense>
        <TrendingHighlights />
        <Suspense fallback={<ContextSkeleton perPage={100} />}>
          <DynamicHomeSegment deviceType={deviceType} category={CATEGORY} />
        </Suspense>
      </main>
    </div>
  );
}
