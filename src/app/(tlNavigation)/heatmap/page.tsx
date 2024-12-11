import HeatmapData from "./components/heatmap/HeatmapData";
import FaqAccordions from "./components/FaqAccordions";
import { Suspense } from "react";
import HeatmapSkeleton from "@/components/skeleton/HeatmapSkeleton";

export default async function Heatmap() {
  return (
    <>
      <section className="main-max">
        <h1 className="mb-6">Today&apos;s Crypto Heatmap</h1>
        <Suspense
          fallback={
            <section className="p-6 bg-surface rounded-2xl h-[90vh]">
              <HeatmapSkeleton gridCellCount={11} index={0} />
            </section>
          }
        >
          <HeatmapData />
        </Suspense>
      </section>
      <section className="main-max mt-20">
        <h2 className="mb-4">What is a Heatmap?</h2>
        <p>
          A heat map is a graphical representation of data where values are
          expressed as colors.
        </p>
      </section>
      <div className="main-max my-6">
        <hr className="bg-outline-varient border-outline-varient"></hr>
      </div>
      <section className="main-max">
        <h2>Frequently asked questions(FAQ)</h2>
        <FaqAccordions />
      </section>
    </>
  );
}
