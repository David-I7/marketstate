import { Suspense } from "react";
import GlobalMetadata from "@/layout/GlobalMetadata";
import TrendingHighlights from "./components/highlights/TrendingHighlights";
import CryptoCurrencies from "./components/cryptoTable/CryptoCurrencies";
import TestFeatures from "@/test/components/TestFeatures";
import Header from "@/layout/Header";
import { headers } from "next/headers";
import WindowProvider from "@/context/WindowContext";
import HomeProvider from "@/context/HomeContext";
import { validateHomeRequest } from "@/utils/validation";
import NavRail from "@/layout/NavRail";
import NavDrawer from "@/layout/NavDrawer";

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

  const { deviceType, PAGE, PER_PAGE, CATEGORY } = validateHomeRequest(
    page,
    perPage,
    UAHeader,
    category
  );

  console.log(deviceType, PAGE, PER_PAGE);

  return (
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
              category={CATEGORY}
            />
          </main>
        </div>
      </HomeProvider>
    </WindowProvider>
  );
}
