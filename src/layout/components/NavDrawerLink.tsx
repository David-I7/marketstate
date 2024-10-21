import { NavLink } from "@/interfaces/links";

const NavDrawerLink = ({ selected = false, icon, label }: NavLink) => {
  const selectedStyles = selected
    ? "text-on-secondary bg-secondary"
    : "bg-surface";
  return (
    <li
      className={`${selectedStyles} h-14 flex items-center px-3 rounded-full cursor-pointer hover:brightness-85`}
    >
      <a className={`no-underline flex items-center gap-2`}>
        {icon}
        {label}
      </a>
    </li>
  );
};

export default NavDrawerLink;
