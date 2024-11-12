"use client";

import IconTarget from "@/components/IconTarget";
import { NavContext } from "@/context/NavContext";
import { useContext } from "react";
import { MdMenu } from "react-icons/md";

const MenuToggleClientWrapper = () => {
  const { toggleVisibility } = useContext(NavContext);

  return (
    <IconTarget handleClick={toggleVisibility} icon={<MdMenu size={24} />} />
  );
};

export default MenuToggleClientWrapper;
