import { getHeatmapData } from "@/lib/coinGecko";
import React from "react";
import Heatmap from "./Heatmap";

const HeatmapData = async () => {
  const { data, error } = await getHeatmapData();
  if (error) throw error;
  console.log(data);

  return (
    <section className="p-6 bg-surface rounded-2xl h-[90vh]">
      <Heatmap data={data!} index={0} />
    </section>
  );
};

export default HeatmapData;
