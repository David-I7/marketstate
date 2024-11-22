import { validateTLNavRequest } from "@/utils/validation";
import { headers } from "next/headers";
import { Suspense } from "react";
import ExchangesTableData from "./components/table/ExchangesTableData";
import WindowProvider from "@/context/WindowContext";
import ContextSkeleton from "@/components/skeleton/ContextSkeleton";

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
    <WindowProvider deviceType={deviceType}>
      <h1 className="px-3 lg:px-6 mb-6">Spot Exchanges</h1>
      <Suspense
        fallback={
          <ContextSkeleton
            favorites={false}
            chipAmount={1}
            perPage={PER_PAGE}
          />
        }
      >
        <ExchangesTableData perPage={PER_PAGE} page={PAGE} />
      </Suspense>
    </WindowProvider>
  );
}
