import TableSkeleton from "@/components/skeleton/TableSkeleton";
import { validateExchangesRequest } from "@/utils/validation";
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

  const { deviceType, PAGE, PER_PAGE } = validateExchangesRequest(
    page,
    perPage,
    UAHeader
  );

  console.log(deviceType, PAGE, PER_PAGE);

  return (
    <>
      <Suspense fallback={<TableSkeleton perPage={PER_PAGE} />}>
        <ExchangesTableData perPage={PER_PAGE} page={PAGE} />
      </Suspense>
    </>
  );
}
