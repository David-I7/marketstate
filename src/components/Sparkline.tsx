"use client";
import { Sparklines, SparklinesLine } from "react-sparklines";
import { getChartColor } from "@/utils/chart";
import React from "react";

const Sparkline = React.memo(
  ({ sparklineData, large }: { sparklineData: number[]; large: boolean }) => {
    const svgWidth = large ? "200" : "130";
    const svgHeight = large ? "56" : "40";

    return (
      <Sparklines
        svgWidth={svgWidth}
        svgHeight={svgHeight}
        data={sparklineData}
      >
        <SparklinesLine
          style={{
            fill: "none",
            strokeWidth: "2px",
          }}
          color={getChartColor(sparklineData)}
        />
      </Sparklines>
    );
  }
);

Sparkline.displayName = "Sparkline";

export default Sparkline;
