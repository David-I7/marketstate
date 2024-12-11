import { Suspense } from "react";
import ExchangesTableData from "./components/table/ExchangesTableData";
import WindowProvider from "@/context/WindowContext";
import ContextSkeleton from "@/components/skeleton/ContextSkeleton";

export default async function Exchanges() {
  return (
    <WindowProvider deviceType={"pc"}>
      <h1 className="main-max mb-6">Spot Exchanges</h1>
      <Suspense
        fallback={
          <ContextSkeleton favorites={false} chipAmount={1} perPage={100} />
        }
      >
        <ExchangesTableData />
      </Suspense>
    </WindowProvider>
  );
}
