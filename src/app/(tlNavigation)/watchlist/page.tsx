import { Suspense } from "react";
import WatchlistTableData from "./table/WatchlistTableData";
import ContextSkeleton from "@/components/skeleton/ContextSkeleton";

export default async function Watchlist() {
  return (
    <>
      <section className="">
        <h1 className="mb-6 main-max">Your Watchlist</h1>
        <Suspense fallback={<ContextSkeleton perPage={25} chipAmount={1} />}>
          <WatchlistTableData />
        </Suspense>
        <p className="mt-8 font-body-xs text-on-surface-body-varient-lowest main-max">
          *Disclaimer: Only top 250 coins will be inisde your watchlist
        </p>
      </section>
    </>
  );
}
