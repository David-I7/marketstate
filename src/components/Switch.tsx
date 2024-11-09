import { useState } from "react";

const Switch = ({ checked = false }: { checked?: boolean }) => {
  const [isChecked, setIsChecked] = useState<boolean>(checked);

  return (
    <input
      onClick={() => setIsChecked(!isChecked)}
      checked={isChecked}
      type="checkbox"
      className={`switch cursor-pointer items-center relative h-8 border bg-surface-container-highest border-outline-normal rounded-full w-[52px] appearance-none outline-2 outline-primary outline-offset-4`}
    />
  );
};

export default Switch;
