import FilterChipDD from "@/components/chips/FilterChipDD";
import CustomizeTableFullScreenDialog from "@/components/customizeTable/CustomizeTableFullScreenDialog";
import Dialog from "@/components/Dialog";
import FullScreenDialog from "@/components/FullScreenDialog";
import ChevronDown from "@/components/icons/ChevronDown";
import IconTarget from "@/components/IconTarget";
import MediumSizeWrapper from "@/components/MediumSizeWrapper";
import SmallSizeWrapper from "@/components/SmallSizeWrapper";
import React, { Suspense, useState } from "react";
import { MdClose, MdOutlineDashboardCustomize } from "react-icons/md";

const CustomizeTableFilterChip = () => {
  const customizeId = "watchlist_customize_filter_chip";
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleState = () => {
    setIsOpen(!isOpen);
  };
  return (
    <FilterChipDD
      isOpen={isOpen}
      toggleState={toggleState}
      leadingIcon={<MdOutlineDashboardCustomize size={18} />}
      label={"Customize"}
      trailingIcon={<ChevronDown />}
      id={customizeId}
    >
      <>
        <Suspense fallback={<></>}>
          <SmallSizeWrapper>
            <FullScreenDialog
              id={customizeId}
              heading={"Customize Table"}
              onClickClose={toggleState}
            >
              <CustomizeTableFullScreenDialog onClickClose={toggleState} />
            </FullScreenDialog>
          </SmallSizeWrapper>
        </Suspense>
        <Suspense fallback={<></>}>
          <MediumSizeWrapper>
            <Dialog
              isOpen={isOpen}
              id={customizeId}
              hasTransition={true}
              toggleDialog={toggleState}
              style={{
                maxWidth: "900px",
                maxHeight: "600px",
                width: "100%",
                height: "100%",
              }}
            >
              {/* Multiple border-radius causes blurry text for some reason */}
              <div className="h-full overflow-hidden p-6">
                <div className="flex bg-surface-container-lowest h-full flex-col overflow-hidden rounded-[32px]">
                  <header className="relative font-semibold font-display text-on-surface-heading text-xl flex justify-center items-center h-12 border-b border-b-outline-varient bg-surface-container-lowest">
                    <div className="absolute right-3">
                      <IconTarget
                        handleClick={toggleState}
                        hover=""
                        color=""
                        icon={<MdClose size={24} />}
                      />
                    </div>
                    Customize Table
                  </header>

                  <CustomizeTableFullScreenDialog onClickClose={toggleState} />
                </div>
              </div>
            </Dialog>
          </MediumSizeWrapper>
        </Suspense>
      </>
    </FilterChipDD>
  );
};

export default CustomizeTableFilterChip;
