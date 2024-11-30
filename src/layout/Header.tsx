<<<<<<< HEAD
import React, { Suspense } from "react";
=======
import React, { lazy } from "react";
>>>>>>> 9c9f69b34752efc381f5eb50a83b30c1a01ebca5
import Logo from "../components/logo/Logo";
import FullLogo from "../components/logo/FullLogo";
import { MdOutlineNotifications } from "react-icons/md";
import IconTarget from "../components/IconTarget";
import DefaultAvatar from "../components/icons/DefaultAvatar";
import MenuToggleClientWrapper from "./MenuToggleClientWrapper";
<<<<<<< HEAD
import SearchProvider from "@/context/SearchContext";
import HomeSearchPopupServer from "@/app/components/HomeSearchPopupServer";
=======
import dynamic from "next/dynamic";
import SearchProvider from "@/context/SearchContext";
const SearchState = dynamic(() => import("./searchBar/SearchState"), {
  ssr: false,
});
>>>>>>> 9c9f69b34752efc381f5eb50a83b30c1a01ebca5

const HomeSearchPopupServer = lazy(
  () => import("./searchBar/HomeSearchPopupServer")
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
<<<<<<< HEAD

      <SearchProvider>
        <Suspense>{<HomeSearchPopupServer />}</Suspense>
=======
      <SearchProvider>
        <SearchState>
          <HomeSearchPopupServer
            perPage={perPage}
            page={page}
            category={category}
          />
        </SearchState>
>>>>>>> 9c9f69b34752efc381f5eb50a83b30c1a01ebca5
      </SearchProvider>

      <div className="flex items-center gap-1">
        <IconTarget icon={<MdOutlineNotifications size={24} />} />
        <DefaultAvatar />
      </div>
    </header>
  );
};

export default Header;
