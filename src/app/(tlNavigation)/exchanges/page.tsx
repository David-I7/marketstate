import TableSkeleton from "@/components/skeleton/TableSkeleton";

import GlobalMetadata from "@/layout/GlobalMetadata";
import Header from "@/layout/Header";

import { validateTLNavRequest } from "@/utils/validation";
import { headers } from "next/headers";
import { Suspense } from "react";
import ExchangesTableData from "./components/table/ExchangesTableData";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Exchanges({ searchParams }: Props) {
  const sParams = await searchParams;
  const h = await headers();
  const UAHeader = h.get("user-agent")!;
  const perPage = sParams["per_page"] as unknown;
  const page = sParams["page"] as unknown;

  const { deviceType, PAGE, PER_PAGE } = validateTLNavRequest(
    page,
    perPage,
    UAHeader
  );

  console.log(deviceType, PAGE, PER_PAGE);

  return (
    <>
      <Header />
      <div className="md:ml-20">
        <main className="mt-32 mx-auto max-w-[1280px]">
          <Suspense fallback={"Loading..."}>
            <GlobalMetadata />
          </Suspense>
          <Suspense fallback={<TableSkeleton perPage={PER_PAGE} />}>
            <ExchangesTableData perPage={PER_PAGE} page={PAGE} />
          </Suspense>
        </main>
      </div>
    </>
  );
}
