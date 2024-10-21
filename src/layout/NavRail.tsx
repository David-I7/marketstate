import { ReactNode } from "react";

type NavRailProps = {
  children: ReactNode;
};

const NavRail = ({ children }: NavRailProps) => {
  return (
    <nav className="bg-surface absolute top-14 bottom-0 left-0 px-1 py-2">
      {children}
    </nav>
  );
};

export default NavRail;
