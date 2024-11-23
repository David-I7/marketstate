import { Suspense } from "react";
import GlobalMetadata from "@/layout/GlobalMetadata";
import TrendingHighlights from "./components/highlights/TrendingHighlights";
import CryptoCurrencies from "./components/cryptoTable/CryptoCurrencies";
import { headers } from "next/headers";
import WindowProvider from "@/context/WindowContext";
import HomeProvider from "@/context/HomeContext";
import { validateHomeRequest } from "@/utils/validation";
import TableSkeleton from "@/components/skeleton/TableSkeleton";
import DynamicHomeSegment from "./components/DynamicHomeSegment";
import GlobalMetadataSkeleton from "@/components/skeleton/GlobalMetadataSkeleton";
import ContextSkeleton from "@/components/skeleton/ContextSkeleton";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Home({ searchParams }: Props) {
  const sParams = await searchParams;
  const h = await headers();
  const UAHeader = h.get("user-agent")!;
  const perPage = sParams["per_page"] as unknown;
  const page = sParams["page"] as unknown;
  const category = sParams["category"] as unknown;

  const {
    deviceType,
    PAGE: unverfiedPage,
    PER_PAGE,
    CATEGORY,
  } = validateHomeRequest(page, perPage, UAHeader, category);

  return (
    <>
      <div className="md:ml-20">
        <main className="mt-32 mx-auto max-w-[1280px]">
          <Suspense fallback={<GlobalMetadataSkeleton />}>
            <GlobalMetadata />
          </Suspense>
          <TrendingHighlights />
          <Suspense fallback={<ContextSkeleton perPage={100} />}>
            <DynamicHomeSegment
              deviceType={deviceType}
              unverifiedPage={unverfiedPage}
              category={CATEGORY}
              perPage={PER_PAGE}
            />
          </Suspense>
        </main>
      </div>
    </>
  );
}
