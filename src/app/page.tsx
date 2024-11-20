import { Suspense } from "react";
import GlobalMetadata from "@/layout/GlobalMetadata";
import TrendingHighlights from "./components/highlights/TrendingHighlights";
import CryptoCurrencies from "./components/cryptoTable/CryptoCurrencies";
<<<<<<< HEAD
=======
import TestFeatures from "@/test/components/TestFeatures";
import Header from "@/layout/Header";
>>>>>>> 9c9f69b34752efc381f5eb50a83b30c1a01ebca5
import { headers } from "next/headers";
import WindowProvider from "@/context/WindowContext";
import HomeProvider from "@/context/HomeContext";
import { validateHomeRequest } from "@/utils/validation";
import TableSkeleton from "@/components/skeleton/TableSkeleton";
import DynamicHomeSegment from "./components/DynamicHomeSegment";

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
<<<<<<< HEAD
    <>
      <div className="md:ml-20">
        <main className="mt-32 mx-auto max-w-[1280px]">
          <Suspense fallback={"Loading..."}>
            <GlobalMetadata />
          </Suspense>
          <TrendingHighlights />
          <Suspense fallback={<TableSkeleton perPage={100} />}>
            <DynamicHomeSegment
              deviceType={deviceType}
              unverifiedPage={unverfiedPage}
=======
    // <TestFeatures />
    <WindowProvider deviceType={deviceType}>
      <HomeProvider perPage={PER_PAGE} page={PAGE} category={CATEGORY}>
        <Header perPage={PER_PAGE} page={PAGE} category={CATEGORY} />
        <NavRail selectedIndex={0} />
        <NavDrawer selectedIndex={0} />
        <div className="md:ml-20">
          <main className="mt-32 mx-auto max-w-[1280px]">
            <Suspense fallback={"Loading..."}>
              <GlobalMetadata />
            </Suspense>
            <TrendingHighlights />

            <CryptoCurrencies
              page={PAGE}
              perPage={PER_PAGE}
>>>>>>> 9c9f69b34752efc381f5eb50a83b30c1a01ebca5
              category={CATEGORY}
              perPage={PER_PAGE}
            />
<<<<<<< HEAD
          </Suspense>
        </main>
      </div>
    </>
=======
          </main>
        </div>
      </HomeProvider>
    </WindowProvider>
>>>>>>> 9c9f69b34752efc381f5eb50a83b30c1a01ebca5
  );
}
