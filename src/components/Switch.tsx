import { useEffect, useState } from "react";
const Switch = ({
  checked = false,
  handleClick,
  name,
  value,
}: {
  checked?: boolean;
  handleClick?: (headingName: string, checked: boolean) => void;
  name: string;
  value: string;
}) => {
  const [isChecked, setIsChecked] = useState<boolean>(checked);

  useEffect(() => {
    setIsChecked(checked);
  }, [checked]);

  return (
    <input
      name={name}
      value={value}
      onChange={() => {
        handleClick?.(value, isChecked);
        setIsChecked(!isChecked);
      }}
      checked={isChecked}
      type="checkbox"
      className={`switch cursor-pointer items-center relative h-8 border bg-surface-container-highest border-outline-normal rounded-full w-[52px] appearance-none outline-2 outline-primary outline-offset-4`}
    />
  );
};

export default Switch;
