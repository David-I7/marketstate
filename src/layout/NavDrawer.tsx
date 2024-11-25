"use client";
import {
  MdStar,
  MdOutlineCurrencyExchange,
  MdStarOutline,
  MdHomeFilled,
} from "react-icons/md";

import OutlineHome from "@/components/icons/OutlineHome";
import Heatmap from "@/components/icons/Heatmap";
import HeatmapOutlined from "@/components/icons/HeatmapOutlined";
import Nfts from "@/components/icons/Nfts";
import NFTsOutlined from "@/components/icons/NFTsOutlined";
import FullLogo from "@/components/logo/FullLogo";
import Link from "next/link";
import { MdMenu } from "react-icons/md";
import Scrim from "@/components/Scrim";
import { useContext, useEffect } from "react";
import { NavContext } from "@/context/NavContext";
import LINKS from "@/data/links";
import { usePathname } from "next/navigation";

const NavDrawer = () => {
  const { isVisible, toggleVisibility } = useContext(NavContext);
  const currentPath = usePathname();
  const selectedIndex = LINKS.get(currentPath);

  const visibleStyles = isVisible ? "showNavDrawer" : "hideNavDrawer";

  useEffect(() => {
    if (isVisible) document.body.style.overflow = "hidden";
    else document.body.style.removeProperty("overflow");
  }, [isVisible]);

  return (
    <>
      <nav
        className={`${visibleStyles} navDrawer bg-surface rounded-r-3xl fixed top-0 bottom-0 left-0 w-[280px] py-2 px-3 z-30 `}
      >
        <div className="flex items-center gap-2">
          <button
            onClick={toggleVisibility}
            className="min-h-10 max-h-10 min-w-10 max-w-10 rounded-full bg-surface hover:brightness-85 flex items-center justify-center"
          >
            <MdMenu size={24} />
          </button>
          <FullLogo />
        </div>
        <ul className="mt-4">
          <li>
            <Link
              onClick={toggleVisibility}
              href={"/"}
              className={`${
                selectedIndex === 0
                  ? "bg-secondary text-on-secondary font-medium"
                  : "bg-surface"
              } hover:brightness-85 rounded-full h-14 w-full px-3 flex items-center gap-2`}
            >
              {selectedIndex === 0 ? (
                <MdHomeFilled size={24} />
              ) : (
                <OutlineHome />
              )}
              Home
            </Link>
          </li>
          <li>
            <Link
              onClick={toggleVisibility}
              href={"/exchanges"}
              className={`${
                selectedIndex === 1
                  ? "bg-secondary text-on-secondary font-medium"
                  : "bg-surface"
              } hover:brightness-85 rounded-full h-14 w-full px-3 flex items-center gap-2`}
            >
              <MdOutlineCurrencyExchange size={24} />
              Exchanges{" "}
            </Link>
          </li>
          <li>
            <Link
              onClick={toggleVisibility}
              href={"/nfts"}
              className={`${
                selectedIndex === 2
                  ? "bg-secondary text-on-secondary font-medium"
                  : "bg-surface"
              } hover:brightness-85 rounded-full h-14 w-full px-3 flex items-center gap-2`}
            >
              {selectedIndex === 2 ? <Nfts /> : <NFTsOutlined />}
              NFTs
            </Link>
          </li>
          <li>
            <Link
              onClick={toggleVisibility}
              href={"/heatmap"}
              className={`${
                selectedIndex === 3
                  ? "bg-secondary text-on-secondary font-medium"
                  : "bg-surface"
              } hover:brightness-85 rounded-full h-14 w-full px-3 flex items-center gap-2`}
            >
              {selectedIndex === 3 ? <Heatmap /> : <HeatmapOutlined />}
              Heatmap
            </Link>
          </li>
          <li>
            <Link
              onClick={toggleVisibility}
              href={"/watchlist"}
              className={`${
                selectedIndex === 4
                  ? "bg-secondary text-on-secondary font-medium"
                  : "bg-surface"
              } hover:brightness-85 rounded-full h-14 w-full px-3 flex items-center gap-2`}
            >
              {selectedIndex === 4 ? (
                <MdStar size={24} />
              ) : (
                <MdStarOutline size={24} />
              )}
              Watchlist
            </Link>
          </li>
        </ul>
      </nav>
      {isVisible ? <Scrim onClickClose={toggleVisibility} /> : null}
    </>
  );
};

export default NavDrawer;
