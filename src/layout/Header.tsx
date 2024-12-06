import React, { Suspense } from "react";
import Logo from "../components/logo/Logo";
import FullLogo from "../components/logo/FullLogo";
import DefaultAvatar from "../components/icons/DefaultAvatar";
import MenuToggleClientWrapper from "./MenuToggleClientWrapper";
import SearchProvider from "@/context/SearchContext";
import HomeSearchPopupServer from "@/app/components/HomeSearchPopupServer";
import CoinGecko from "@/components/icons/CoinGecko";

const Header = () => {
  return (
    <header className="fixed z-20 top-0 left-0 right-0 flex h-14 items-center justify-between pr-3 pl-[2px] lg:pr-6 md:pl-5 bg-surface">
      <div className="flex gap-2 items-center">
        <MenuToggleClientWrapper />
        <FullLogo responsive={true} />
        <Logo responsive={true} />
      </div>

      <SearchProvider>
        <Suspense fallback={<></>}>
          <HomeSearchPopupServer />
        </Suspense>
      </SearchProvider>

      <div className="flex items-center gap-2 pl-2 sm:pl-0">
        <CoinGecko />
        {/* <DefaultAvatar /> */}
      </div>
    </header>
  );
};

export default Header;
