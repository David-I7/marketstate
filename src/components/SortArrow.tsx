import Triangle from "./icons/Triangle";

type SortArrowProps = {
  order?: "asc" | "desc";
  visible?: boolean;
};

const SortArrow = ({ order = "desc", visible }: SortArrowProps) => {
  return (
    <Triangle
      color={
        order === "desc"
          ? `${visible ? "visible" : "invisible"} rotate-180 sort-arrow`
          : `${visible ? "visible" : "invisible"} sort-arrow`
      }
    />
  );
};

export default SortArrow;
