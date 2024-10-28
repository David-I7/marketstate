import { SetStateAction, Dispatch } from "react";

type PageBubbleProps = {
  selectedIndex: number;
  index: number;
  setIndex: Dispatch<SetStateAction<number>>;
};

const PageBubble = ({ selectedIndex, setIndex, index }: PageBubbleProps) => {
  const conditionalStyles = selectedIndex === index ? `bg-primary` : "";
  const handleIndexChange = () => {
    console.log(index, selectedIndex);
    if (selectedIndex === index) return;
    setIndex(index);
  };
  return (
    <button
      onClick={handleIndexChange}
      className={`${conditionalStyles} h-2 w-2 border border-outline-varient rounded-full`}
    ></button>
  );
};

export default PageBubble;
