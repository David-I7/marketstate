"use client";
import { Favorites } from "@/app/components/cryptoTable/CryptoTable";
import useLocalStorage from "@/hooks/useLocalStorage";
import React from "react";
import { MdStar, MdStarOutline } from "react-icons/md";

const WatchlistToggle = ({
  coinId,
  coinName,
}: {
  coinId: string;
  coinName: string;
}) => {
  const [FAVORITES, setFAVORITES] = useLocalStorage<Favorites>("favorites", {});

  const toggleFavorites = () => {
    if (FAVORITES[coinId]) {
      delete FAVORITES[coinId];
      setFAVORITES({ ...FAVORITES });
    } else {
      FAVORITES[coinId] = coinName;
      setFAVORITES({ ...FAVORITES });
    }
  };

  const isInWatchlist = FAVORITES[coinId];

  const favoritesStyle = isInWatchlist
    ? "bg-secondary text-on-secondary"
    : "bg-surface-container-normal text-on-surface-body";

  return (
    <button
      title={`${isInWatchlist ? "Remove from watchlist" : "Add to watchlist"}`}
      onClick={toggleFavorites}
      className={`${favoritesStyle} flex-shrink-0 rounded-full h-8 w-8 grid place-content-center`}
    >
      {isInWatchlist ? <MdStar size={24} /> : <MdStarOutline size={24} />}
    </button>
  );
};

export default WatchlistToggle;
