import React from "react";
import Logo from "../components/Logo";
import FullLogo from "../components/FullLogo";
import {
  MdOutlineSearch,
  MdMenu,
  MdOutlineNotifications,
} from "react-icons/md";
import IconTarget from "../components/IconTarget";
import DefaultAvatar from "../components/icons/DefaultAvatar";

const Header = () => {
  return (
    <header className="fixed z-20 top-0 left-0 right-0 flex h-14 items-center pr-3 pl-[2px] lg:pr-6 md:pl-5 bg-surface justify-between">
      <div className="flex gap-2 items-center">
        <IconTarget icon={<MdMenu size={24} />} />
        <FullLogo responsive={true} />
        <Logo responsive={true} />
      </div>
      <div className="flex items-center gap-1">
        <IconTarget icon={<MdOutlineSearch size={24} />} />
        <IconTarget icon={<MdOutlineNotifications size={24} />} />
        <DefaultAvatar />
      </div>
    </header>
  );
};

export default Header;
