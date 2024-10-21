import NavDrawerLink from "./NavDrawerLink";
import NavRailLink from "./NavRailLink";
import type { NavLinks } from "@/interfaces/links";

type NavLinksProps = {
  links: NavLinks;
  linkType: "NavRail" | "NavDrawer";
};

const NavLinks = ({ links, linkType }: NavLinksProps) => {
  return (
    <ul>
      {links.map((link) => {
        if (linkType === "NavDrawer")
          return (
            <NavDrawerLink
              key={link.label?.concat(linkType)}
              selected={link.selected}
              icon={link.icon}
              label={link.label!}
            />
          );
        else if (linkType === "NavRail")
          return (
            <NavRailLink
              key={link.label?.concat(linkType)}
              selected={link.selected}
              icon={link.icon}
              label={link.label!}
            />
          );
      })}
    </ul>
  );
};

export default NavLinks;
