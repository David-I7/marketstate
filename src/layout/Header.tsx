import React, { lazy } from "react";
import Logo from "../components/logo/Logo";
import FullLogo from "../components/logo/FullLogo";
import { MdOutlineNotifications } from "react-icons/md";
import IconTarget from "../components/IconTarget";
import DefaultAvatar from "../components/icons/DefaultAvatar";
import MenuToggleClientWrapper from "./MenuToggleClientWrapper";
import dynamic from "next/dynamic";
import SearchProvider from "@/context/SearchContext";
const SearchState = dynamic(() => import("./searchBar/SearchState"), {
  ssr: false,
});

const HomeSearchPopupServer = lazy(
  () => import("../app/components/HomeSearchPopupServer")
);

const Header = ({
  perPage,
  page,
  category,
}: {
  perPage: number;
  page: number;
  category: string;
}) => {
  return (
    <header className="fixed z-20 top-0 left-0 right-0 flex h-14 items-center justify-between pr-3 pl-[2px] lg:pr-6 md:pl-5 bg-surface">
      <div className="flex gap-2 items-center">
        <MenuToggleClientWrapper />
        <FullLogo responsive={true} />
        <Logo responsive={true} />
      </div>
      <SearchProvider>
        <SearchState>
          <HomeSearchPopupServer
            perPage={perPage}
            page={page}
            category={category}
          />
        </SearchState>
      </SearchProvider>

      <div className="flex items-center gap-1">
        <IconTarget icon={<MdOutlineNotifications size={24} />} />
        <DefaultAvatar />
      </div>
    </header>
  );
};

export default Header;
