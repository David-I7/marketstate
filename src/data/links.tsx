import type { NavLinks, NavLink } from "@/interfaces/links";
import {
  MdOutlineHome,
  MdCurrencyExchange,
  MdStarOutline,
} from "react-icons/md";
import HeatmapOutlined from "@/components/icons/HeatmapOutlined";
import NFTsOutlined from "@/components/icons/NFTsOutlined";

const DEFAULT_NAV_LINKS: {
  HOME: NavLink;
  EXCHANGES: NavLink;
  NFTS: NavLink;
  HEATMAP: NavLink;
  WATCHLIST: NavLink;
} = {
  HOME: {
    selected: false,
    label: "Home",
    icon: <MdOutlineHome size={24} />,
  },
  EXCHANGES: {
    selected: false,
    label: "Exchanges",
    icon: <MdCurrencyExchange size={24} />,
  },
  NFTS: {
    selected: false,
    label: "NFTs",
    icon: <NFTsOutlined />,
  },
  HEATMAP: {
    selected: false,
    label: "Heatmap",
    icon: <HeatmapOutlined />,
  },
  WATCHLIST: {
    selected: false,
    label: "Watchlist",
    icon: <MdStarOutline size={24} />,
  },
};

export default function getLinks(
  options?: Partial<typeof DEFAULT_NAV_LINKS>
): NavLinks {
  DEFAULT_NAV_LINKS.HOME = {
    ...DEFAULT_NAV_LINKS.HOME,
    ...options?.HOME,
  };
  DEFAULT_NAV_LINKS.EXCHANGES = {
    ...DEFAULT_NAV_LINKS.EXCHANGES,
    ...options?.EXCHANGES,
  };
  DEFAULT_NAV_LINKS.NFTS = {
    ...DEFAULT_NAV_LINKS.NFTS,
    ...options?.NFTS,
  };
  DEFAULT_NAV_LINKS.HEATMAP = {
    ...DEFAULT_NAV_LINKS.HEATMAP,
    ...options?.HEATMAP,
  };
  DEFAULT_NAV_LINKS.WATCHLIST = {
    ...DEFAULT_NAV_LINKS.WATCHLIST,
    ...options?.WATCHLIST,
  };

  return [
    DEFAULT_NAV_LINKS.HOME,
    DEFAULT_NAV_LINKS.EXCHANGES,
    DEFAULT_NAV_LINKS.NFTS,
    DEFAULT_NAV_LINKS.HEATMAP,
    DEFAULT_NAV_LINKS.WATCHLIST,
  ];
}
