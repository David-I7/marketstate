import { Suspense } from "react";
import GlobalMetadata from "@/layout/GlobalMetadata";
import TrendingHighlights from "./components/highlights/TrendingHighlights";
import CryptoCurrencies from "./components/cryptoTable/CryptoCurrencies";
// import TestRerender from "./test/components/TestRerender";
import { headers } from "next/headers";
import WindowProvider from "@/context/WindowContext";
import HomeProvider from "@/context/HomeContext";
import { validateHomeRequest } from "@/utils/validation";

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
    <HomeProvider perPage={PER_PAGE} page={PAGE} category={CATEGORY}>
      <WindowProvider deviceType={deviceType}>
        <main className="mt-[72px] mx-auto max-w-[1200px]">
          <Suspense fallback={"Loading..."}>
            <GlobalMetadata />
          </Suspense>
          <TrendingHighlights />

          <CryptoCurrencies
            page={PAGE}
            perPage={PER_PAGE}
            category={CATEGORY}
          />
          {/* <TestRerender /> */}
        </main>
      </WindowProvider>
    </HomeProvider>
  );
}
