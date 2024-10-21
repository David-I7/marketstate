import { ReactNode } from "react";

export type NavLink = {
  icon: ReactNode;
  selected: boolean;
  label?: string;
};

export type NavLinks = NavLink[];
