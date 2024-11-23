"use client";

import React, { Suspense, useMemo, useState } from "react";
import MediumSizeWrapper from "../MediumSizeWrapper";
import DropDown from "../buttons/DropDown";
import SmallSizeWrapper from "../SmallSizeWrapper";
import { lazy } from "react";

const PerPageList = lazy(() => import("./PerPageList"));
const PerPageBottomSheet = lazy(() => import("./PerPageBottomSheet"));

type DynamicDropDownProps = {
  deviceTypeWidth: number;
  perPage: number;
  category: string;
  handleConfirmedSelection: (per_page: number, category: string) => void;
};

const DynamicDropDown = ({
  deviceTypeWidth,
  perPage,
  category,
  handleConfirmedSelection,
}: DynamicDropDownProps) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const id = useMemo(() => crypto.randomUUID(), []);

  const onClickClose = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <>
      <MediumSizeWrapper>
        <DropDown
          id={id}
          isOpen={isExpanded}
          toggleVisibility={onClickClose}
          containerClass="max-h-8"
          style={{
            paddingRight: "4px",
            paddingLeft: "8px",
            gap: "4px",
            zIndex: 19,
          }}
          label={perPage.toString()}
        >
          <Suspense fallback={<></>}>
            <PerPageList
              perPage={perPage}
              handleConfirmedSelection={handleConfirmedSelection}
              category={category}
              id={id}
              onClickClose={onClickClose}
            />
          </Suspense>
        </DropDown>
      </MediumSizeWrapper>
      <SmallSizeWrapper>
        <DropDown
          id={id}
          isOpen={isExpanded}
          toggleVisibility={onClickClose}
          style={{ paddingRight: "4px", paddingLeft: "8px", gap: "4px" }}
          label={perPage.toString()}
        >
          <Suspense fallback={<></>}>
            <PerPageBottomSheet
              category={category}
              id={id}
              size={deviceTypeWidth}
              onClickClose={onClickClose}
              handleConfirmedSelection={handleConfirmedSelection}
            />
          </Suspense>
        </DropDown>
      </SmallSizeWrapper>
    </>
  );
};

export default DynamicDropDown;
