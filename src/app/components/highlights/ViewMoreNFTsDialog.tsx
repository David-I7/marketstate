"use client";
import React, { useState } from "react";
import { MdChevronRight, MdClose } from "react-icons/md";
import Percentage from "../../../components/Percentage";
import { formatCurrency } from "@/utils/numbers";
import { RelevantTrendingData } from "@/lib/coinGecko";
import Dialog from "@/components/Dialog";
import Trending from "@/components/icons/Trending";
import IconTarget from "@/components/IconTarget";

const ViewMoreDialogNFTs = ({
  data,
  toggleDialog,
  isOpen,
}: {
  data: RelevantTrendingData;
  isOpen: boolean;
  toggleDialog: () => void;
}) => {
  const id = "view_more_coins_dialog";

  return (
    <>
      <button
        aria-expanded={isOpen}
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
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) toggleDialog();
          }}
          className="p-6 h-full overflow-hidden rounded-[32px]"
        >
          <div className="flex flex-col overflow-hidden bg-surface-container-lowest  h-full rounded-[32px]">
            <div className="relative flex items-center justify-center text-on-surface-heading-varient font-body-l font-medium h-12 border-b border-b-outline-varient">
              <Trending />
              <p>Top Trending NFTs</p>
              <div className="absolute right-3">
                <IconTarget
                  handleClick={toggleDialog}
                  hover=""
                  color=""
                  icon={<MdClose size={24} />}
                />
              </div>
            </div>
            <section className="font-body-s flex-1 p-3 overflow-y-auto">
              <div className="flex font-medium justify-between">
                NFT{" "}
                <div className="flex gap-2">
                  Price <div className="w-[66px]  flex justify-end">24h%</div>
                </div>
              </div>
              <ol>
                {data.nfts.map((NFT) => {
                  return (
                    <li
                      key={`view_more_${NFT.id}`}
                      className="flex items-center justify-between gap-2 border-b border-outline-varient py-2 last:border-b-0  min-h-14"
                    >
                      <div className="flex items-center gap-2">
                        <div className="min-h-6 max-h-6 min-w-6 max-w-6 rounded-lg overflow-hidden flex items-center justify-center">
                          <img
                            loading="lazy"
                            src={NFT.thumb}
                            width={"24px"}
                            height={"24px"}
                            alt="Logo"
                          />
                        </div>
                        {NFT.name}
                      </div>
                      <div className="flex items-center gap-2">
                        {formatCurrency(
                          NFT.floor_price_in_native_currency,
                          NFT.symbol
                        )}
                        <div className="w-[66px] flex justify-end">
                          {NFT.floor_price_24h_percentage_change >= 100 ? (
                            <Percentage
                              percentage={NFT.floor_price_24h_percentage_change}
                              MIN_MAX_PRECISION={0}
                            />
                          ) : (
                            <Percentage
                              percentage={NFT.floor_price_24h_percentage_change}
                            />
                          )}
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
              <p className="font-body-s text-on-surface-body-varient-low mt-4 mb-1">
                This list is sorted by Nfts that are most searched for in the
                last day
              </p>
            </section>
          </div>
        </div>
      </Dialog>
    </>
  );
};

export default ViewMoreDialogNFTs;
