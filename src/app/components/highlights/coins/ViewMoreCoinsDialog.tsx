"use client";
import React, { Suspense } from "react";
import { MdChevronRight } from "react-icons/md";
import { RelevantTrendingData } from "@/lib/coinGecko";
import Dialog from "@/components/Dialog";
import { lazy } from "react";
import ScrimFallback from "../ScrimFallback";

const ViewMoreDialogCoinsContent = lazy(
  () => import("./ViewMoreCoinsDialogContent")
);

type ViewMoreDialogCoinsProps = {
  data: RelevantTrendingData;
  id: string;
  isOpen: boolean;
  toggleDialog: () => void;
};

const ViewMoreDialogCoins = ({
  data,
  isOpen,
  toggleDialog,
  id,
}: ViewMoreDialogCoinsProps) => {
  return (
    <>
      <button
        aria-haspopup={isOpen}
        aria-controls={id}
        onClick={toggleDialog}
        className="flex items-center text-primary font-medium font-body-s"
      >
        View More
        <MdChevronRight size={18} />
      </button>
      <Dialog
        style={{
          maxWidth: "900px",
          maxHeight: "600px",
          width: "100%",
          height: "100%",
        }}
        id={id}
        isOpen={isOpen}
        toggleDialog={toggleDialog}
        hasTransition={true}
      >
        <Suspense fallback={<ScrimFallback />}>
          <ViewMoreDialogCoinsContent data={data} toggleDialog={toggleDialog} />
        </Suspense>
      </Dialog>
    </>
  );
};

export default ViewMoreDialogCoins;
