import { Icon } from "@/interfaces/icons";

const Triangle = ({
  width = "8px",
  height = "5px",
  color,
}: Icon & { color?: string }) => {
  return (
    <svg
      className={color}
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 8 5"
      fill="currentColor"
    >
      <path d="M3.82767 0.126346C3.93442 -0.00709557 4.13738 -0.00709586 4.24413 0.126346L7.6893 4.4328C7.82898 4.60741 7.70467 4.86606 7.48107 4.86606H0.590733C0.367132 4.86606 0.242819 4.60741 0.382502 4.4328L3.82767 0.126346Z" />
    </svg>
  );
};

export default Triangle;
