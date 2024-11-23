import React from "react";

const CardSkeleton = () => {
  return (
    <div className="w-[308] aspect-[3/4] rounded-2xl border border-outline-varient overflow-hidden">
      <div className="h-1/3 w-full relative">
        <div
          className={`
           bg-surface-container-low
         h-full w-full`}
        ></div>
        <div className="bottom-0 left-2 bg-surface-container-lowest translate-y-2/4 absolute rounded-full p-[2px] grid place-content-center">
          <div
            className={"bg-surface-container-low rounded-full w-16 h-16"}
          ></div>
        </div>
      </div>
      <div className="flex gap-2 justify-end mt-2 mr-2">
        <div className="flex flex-col items-center gap-2">
          <div className="h-7 w-12 bg-surface-container-low rounded-sm"></div>
          <div className="h-3 w-12 bg-surface-container-low rounded-sm"></div>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div className="h-7 w-12 bg-surface-container-low rounded-sm"></div>
          <div className="h-3 w-12 bg-surface-container-low rounded-sm"></div>
        </div>
      </div>
      <div className="flex items-center gap-2 px-2 w-full mt-2">
        <div className="h-5 rounded w-36 bg-surface-container-low"></div>
        <div className="h-5 w-7 rounded bg-surface-container-low"></div>
      </div>
      <div className="flex flex-col gap-1 px-2 mt-4 pb-2">
        <div className="flex gap-1">
          <div className="min-h-20 rounded-lg flex-1 flex flex-col items-center gap-1 justify-center bg-surface-container-low">
            <div className="font-body-s"></div>
            <div className="font-body-xs">
              <div className="font-body-l font-medium text-center"></div>
            </div>
          </div>
          <div className="min-h-20 rounded-lg flex-1 flex flex-col items-center gap-1 justify-center bg-surface-container-low">
            <div className="font-body-s text-on-surface-bodyt"></div>
            <div className="font-body-xs flex flex-col items-center">
              <div className="font-body-l font-medium text-center"></div>
            </div>
          </div>
        </div>

        <div className="min-h-20 rounded-lg flex-1 flex flex-col items-center gap-1 justify-center bg-surface-container-low">
          <div className="font-body-s text-on-surface-body"></div>
          <div className="font-body-xs flex flex-col items-center">
            <div className="font-body-l font-medium text-center"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardSkeleton;
