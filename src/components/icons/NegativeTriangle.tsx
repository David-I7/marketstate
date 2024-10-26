import { Icon } from "@/interfaces/icons";

const NegativeTriangle = ({
  width = "8px",
  height = "5px",
  color,
}: Icon & { color?: string }) => {
  return (
    <svg
      color={color}
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 8 5"
      fill="currentColor"
    >
      <path d="M4.08437 4.80478C4.0043 4.90486 3.85208 4.90486 3.77202 4.80478L0.188143 0.32494C0.0833804 0.193987 0.176615 7.96874e-07 0.344316 7.82213e-07L7.51207 1.55588e-07C7.67977 1.40927e-07 7.773 0.193986 7.66824 0.324939L4.08437 4.80478Z" />
    </svg>
  );
};

export default NegativeTriangle;
