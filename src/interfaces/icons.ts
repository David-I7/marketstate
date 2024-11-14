import { ReactNode } from "react";

export type Icon = {
  width?: string;
  height?: string;
};

export type IconTarget = {
  handleClick?: () => void;
  width?: string;
  height?: string;
  round?: string;
  icon: ReactNode;
  hover?: string;
  color?: string;
  style?: React.CSSProperties;
};
