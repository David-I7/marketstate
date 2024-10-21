import { NavLink } from "@/interfaces/links";

const NavRailLink = ({ selected = false, icon, label }: NavLink) => {
  const selectedStyles = selected
    ? "text-on-secondary bg-secondary font-semibold"
    : "bg-surface";
  return (
    <li
      className={`${selectedStyles} h-[72px] w-[72px] grid place-content-center rounded-xl cursor-pointer hover:brightness-85 font-body-xs`}
    >
      <a className={`no-underline flex items-center gap-1 flex-col`}>
        {icon}
        {label}
      </a>
    </li>
  );
};

export default NavRailLink;
