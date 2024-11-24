import HighlightsContainer from "@/app/components/highlights/HighlightsContainer";
import React from "react";

const TrendingHighlightsSkeleton = () => {
  return (
    <>
      <div className="hidden lg:block flex-1">
        <HighlightsContainer>
          <div className="min-w-full min-h-full flex flex-col">
            <div className="flex justify-between items-center">
              <div className="flex gap-2 items-center">
                <div className="rounded h-[18px] w-[18px] bg-surface-container-low"></div>
                <div className="h-5 rounded w-32 bg-surface-container-low"></div>
              </div>

              <div className="h-4 rounded w-20 bg-surface-container-low"></div>
            </div>
            <div className="flex-1 flex flex-col justify-center items-center gap-2">
              <div className="flex-1 w-full mt-2">
                <div className="flex flex-1 w-full items-center justify-between h-10">
                  <div className="flex w-full items-center gap-2">
                    <div className="rounded-full h-6 w-6 bg-surface-container-low"></div>
                    <div className="rounded h-4 w-20 bg-surface-container-low"></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-4 rounded w-16 bg-surface-container-low"></div>
                    <div className="h-4 rounded w-16 bg-surface-container-low"></div>
                  </div>
                </div>
                <div className="h-10 flex flex-1 w-full items-center justify-between">
                  <div className="flex w-full items-center gap-2">
                    <div className="rounded-full h-6 w-6 bg-surface-container-low"></div>
                    <div className="rounded h-4 w-20 bg-surface-container-low"></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-4 rounded w-16 bg-surface-container-low"></div>
                    <div className="h-4 rounded w-16 bg-surface-container-low"></div>
                  </div>
                </div>
                <div className="h-10 flex flex-1 w-full items-center justify-between">
                  <div className="flex w-full items-center gap-2">
                    <div className="rounded-full h-6 w-6 bg-surface-container-low"></div>
                    <div className="rounded h-4 w-20 bg-surface-container-low"></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-4 rounded w-16 bg-surface-container-low"></div>
                    <div className="h-4 rounded w-16 bg-surface-container-low"></div>
                  </div>
                </div>
              </div>

              <div className="lg:hidden flex gap-1 justify-center items-end h-4">
                <div className="rounded-full h-2 w-2 bg-surface-container-low"></div>
                <div className="rounded-full h-2 w-2 bg-surface-container-low"></div>
              </div>
            </div>
          </div>
        </HighlightsContainer>
      </div>

      <HighlightsContainer>
        <div className="min-w-full min-h-full flex flex-col">
          <div className="flex justify-between items-center">
            <div className="flex gap-2 items-center">
              <div className="rounded h-[18px] w-[18px] bg-surface-container-low"></div>
              <div className="h-5 rounded w-32 bg-surface-container-low"></div>
            </div>

            <div className="h-4 rounded w-20 bg-surface-container-low"></div>
          </div>
          <div className="flex-1 flex flex-col justify-center items-center gap-2">
            <div className="flex-1 w-full mt-2">
              <div className="flex flex-1 w-full items-center justify-between h-10">
                <div className="flex w-full items-center gap-2">
                  <div className="rounded-full h-6 w-6 bg-surface-container-low"></div>
                  <div className="rounded h-4 w-20 bg-surface-container-low"></div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 rounded w-16 bg-surface-container-low"></div>
                  <div className="h-4 rounded w-16 bg-surface-container-low"></div>
                </div>
              </div>
              <div className="h-10 flex flex-1 w-full items-center justify-between">
                <div className="flex w-full items-center gap-2">
                  <div className="rounded-full h-6 w-6 bg-surface-container-low"></div>
                  <div className="rounded h-4 w-20 bg-surface-container-low"></div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 rounded w-16 bg-surface-container-low"></div>
                  <div className="h-4 rounded w-16 bg-surface-container-low"></div>
                </div>
              </div>
              <div className="h-10 flex flex-1 w-full items-center justify-between">
                <div className="flex w-full items-center gap-2">
                  <div className="rounded-full h-6 w-6 bg-surface-container-low"></div>
                  <div className="rounded h-4 w-20 bg-surface-container-low"></div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-4 rounded w-16 bg-surface-container-low"></div>
                  <div className="h-4 rounded w-16 bg-surface-container-low"></div>
                </div>
              </div>
            </div>

            <div className="lg:hidden flex gap-1 justify-center items-end h-4">
              <div className="rounded-full h-2 w-2 bg-surface-container-low"></div>
              <div className="rounded-full h-2 w-2 bg-surface-container-low"></div>
            </div>
          </div>
        </div>
      </HighlightsContainer>
    </>
  );
};

export default TrendingHighlightsSkeleton;
