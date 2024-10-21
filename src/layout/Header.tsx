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
    <header className="flex h-14 items-center pr-3 bg-surface justify-between">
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
