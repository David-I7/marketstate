import NavDrawer from "@/layout/NavDrawer";
import NavLinks from "@/layout/components/NavLinks";
import getLinks from "@/data/links";
import { MdHome } from "react-icons/md";
import NavRail from "@/layout/NavRail";

export default function Home() {
  return (
    // <NavDrawer>
    //   <NavLinks
    //     links={getLinks({
    //       HOME: { selected: true, icon: <MdHome size={24} /> },
    //     })}
    //     linkType="NavDrawer"
    //   />
    // </NavDrawer>
    <NavRail>
      <NavLinks
        linkType="NavRail"
        links={getLinks({
          HOME: { selected: true, icon: <MdHome size={24} /> },
        })}
      />
    </NavRail>
  );
}
