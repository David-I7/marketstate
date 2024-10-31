"use client";
import { Sparklines, SparklinesLine } from "react-sparklines";
import { getChartColor } from "@/utils/chart";

export default function Sparkline({
  sparklineData,
}: {
  sparklineData: number[];
}) {
  return (
    <Sparklines
      svgWidth={"130"}
      svgHeight={"100%"}
      width={130}
      height={40}
      data={sparklineData}
    >
      <SparklinesLine
        style={{ fill: "none" }}
        color={getChartColor(sparklineData)}
      />
    </Sparklines>
  );
}
