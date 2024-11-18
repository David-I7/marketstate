"use client";

import TrendingCoins from "./coins/TrendingCoins";
import TrendingNfts from "./nfts/TrendingNfts";
import { useEffect, useRef, useState } from "react";
import { RelevantTrendingData } from "@/lib/coinGecko";
import PageBubble from "./PageBubble";

type TrendingCarouselProps = {
  data: RelevantTrendingData;
  nftIsOpen: boolean;
  toggleNFTDialog: () => void;
  coinIsOpen: boolean;
  toggleCOINDialog: () => void;
};

const TrendingCarousel = ({
  data,
  nftIsOpen,
  coinIsOpen,
  toggleCOINDialog,
  toggleNFTDialog,
}: TrendingCarouselProps) => {
  const trendingRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState<number>(0);
  useEffect(() => {
    const PARENT_PADDING = -12;

    //Manual transition on button press (Index change)

    let isTransitioning = false;

    trendingRef.current!.style.transition = "transform 300ms ease-out";
    if (index === 0) {
      trendingRef.current!.style.transform = `translateX(0px)`;
      isTransitioning = true;
    } else {
      const trendingWidth = trendingRef.current!.offsetWidth!;

      trendingRef.current!.style.transform = `translateX(${
        -trendingWidth + PARENT_PADDING
      }px)`;
      isTransitioning = true;
    }

    //Dynamic transition on interval

    const createInterval = () => {
      return setInterval(() => {
        trendingRef.current!.style.transition = "transform 300ms ease-out";

        if (index === 1) {
          setIndex(0);
          return;
        } else if (index === 0) {
          setIndex(1);
        }
      }, 10000);
    };

    let intervalId: NodeJS.Timeout;

    const handleResize = (observedElements: ResizeObserverEntry[]) => {
      if (intervalId) clearInterval(intervalId);
      if (observedElements.length <= 0) return;
      if (!trendingRef.current) return;

      trendingRef.current.addEventListener("transitionend", () => {
        trendingRef.current!.style.transition = "";
      });

      if (index === 0) {
        intervalId = createInterval();
      } else {
        trendingRef.current.style.transform = `translateX(${
          -observedElements[0].contentRect.width + PARENT_PADDING
        }px)`;
        intervalId = createInterval();
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(trendingRef.current!);

    // Refs get set to null when component unmounts so we store a reference to that element
    const observedElement = trendingRef.current!;

    return () => {
      clearInterval(intervalId);
      resizeObserver.unobserve(observedElement);
    };
  });

  return (
    <>
      <div ref={trendingRef} className="flex gap-3">
        <TrendingCoins
          isOpen={coinIsOpen}
          toggleDialog={toggleCOINDialog}
          data={data}
        />
        <TrendingNfts
          isOpen={nftIsOpen}
          toggleDialog={toggleNFTDialog}
          data={data}
        />
      </div>
      <div className="flex gap-1 justify-center items-end h-4">
        <PageBubble index={0} selectedIndex={index} setIndex={setIndex} />
        <PageBubble index={1} selectedIndex={index} setIndex={setIndex} />
      </div>
    </>
  );
};

export default TrendingCarousel;
