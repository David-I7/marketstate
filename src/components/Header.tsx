import React from "react";
import Logo from "./Logo";
import FilledButton from "./FilledButton";
import OutlineButton from "./OutlineButton";
import { MdOutlineSearch, MdMenu } from "react-icons/md";
import IconTarget from "./IconTarget";

const Header = () => {
  return (
    <header className="flex h-14 items-center pr-3">
      <div className="flex gap-2 items-center [@media_(max-width:_360px)]:overflow-hidden [@media_(max-width:_360px)]:min-w-10 [@media_(max-width:_360px)]:w-10">
        <IconTarget icon={<MdMenu size={24} />} />
        <Logo />
      </div>
      <div className="flex items-center gap-2 flex-1 justify-end">
        <IconTarget icon={<MdOutlineSearch size={24} />} />
        <OutlineButton label="Log in" />
        <FilledButton label="Sign up" isSpecial={true} />
      </div>
    </header>
  );
};

export default Header;
