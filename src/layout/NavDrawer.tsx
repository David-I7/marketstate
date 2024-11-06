import { ReactNode } from "react";
import FullLogo from "@/components/FullLogo";
import Link from "next/link";
import { MdMenu } from "react-icons/md";

type NavDrawerProps = {
  children: ReactNode;
};

const NavDrawer = ({ children }: NavDrawerProps) => {
  return (
    <nav className="bg-surface rounded-r-3xl absolute top-0 bottom-0 left-0 w-80 px-3 py-2">
      <div className="flex items-center gap-2 ml-3 pb-3">
        <MdMenu size={24} />
        <FullLogo />
      </div>
      {children}
    </nav>
  );
};

export default NavDrawer;
