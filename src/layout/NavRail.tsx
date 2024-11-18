"use client";
import Link from "next/link";
import {
  MdHomeFilled,
  MdOutlineHome,
  MdStar,
  MdOutlineCurrencyExchange,
  MdStarOutline,
} from "react-icons/md";
import Heatmap from "@/components/icons/Heatmap";
import HeatmapOutlined from "@/components/icons/HeatmapOutlined";
import Nfts from "@/components/icons/Nfts";
import NFTsOutlined from "@/components/icons/NFTsOutlined";
import { usePathname, useSearchParams } from "next/navigation";
import LINKS from "@/data/links";

const NavRail = () => {
  const currentPath = usePathname();
  const selectedIndex = LINKS.get(currentPath);

  return (
    <nav className="bg-surface fixed top-14 bottom-0 left-0 px-1 py-2 font-body-xs hidden md:block z-20">
      <ul>
        <li>
          <Link
            href={`/`}
            className={`${
              selectedIndex === 0
                ? "bg-secondary text-on-secondary font-medium"
                : "bg-surface"
            }
             cursor-pointer hover:brightness-85 w-[72px] h-[72px] flex flex-col justify-center rounded-xl items-center gap-1`}
          >
            {selectedIndex === 0 ? (
              <MdHomeFilled size={24} />
            ) : (
              <MdOutlineHome size={24} />
            )}
            Home
          </Link>
        </li>
        <li>
          <Link
            href={`/exchanges`}
            className={`${
              selectedIndex === 1
                ? "bg-secondary text-on-secondary font-medium"
                : "bg-surface"
            }
             cursor-pointer hover:brightness-85 w-[72px] h-[72px] flex flex-col justify-center rounded-xl items-center gap-1`}
          >
            <MdOutlineCurrencyExchange size={24} />
            Exchanges
          </Link>
        </li>
        <li>
          <Link
            href={`/nfts`}
            className={`${
              selectedIndex === 2
                ? "bg-secondary text-on-secondary font-medium"
                : "bg-surface"
            }
             cursor-pointer hover:brightness-85 w-[72px] h-[72px] flex flex-col justify-center rounded-xl items-center gap-1`}
          >
            {selectedIndex === 2 ? <Nfts /> : <NFTsOutlined />}
            NFTs
          </Link>
        </li>
        <li>
          <Link
            href={`/heatmap`}
            className={`${
              selectedIndex === 3
                ? "bg-secondary text-on-secondary font-medium"
                : "bg-surface"
            }
             cursor-pointer hover:brightness-85 w-[72px] h-[72px] flex flex-col justify-center rounded-xl items-center gap-1`}
          >
            {selectedIndex === 3 ? <Heatmap /> : <HeatmapOutlined />}
            Heatmap
          </Link>
        </li>
        <li>
          <Link
            href={`/watchlist`}
            className={`${
              selectedIndex === 4
                ? "bg-secondary text-on-secondary font-medium"
                : "bg-surface"
            }
             cursor-pointer hover:brightness-85 w-[72px] h-[72px] flex flex-col justify-center rounded-xl items-center gap-1`}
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
  );
};

export default NavRail;
