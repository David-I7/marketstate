import { ReactNode } from "react";
import { MdClose } from "react-icons/md";
import IconTarget from "./IconTarget";

type BottomSheetProps = {
  heading: ReactNode;
  children: ReactNode;
};

const BottomSheet = ({ heading, children }: BottomSheetProps) => {
  return (
    <dialog className="flex flex-col">
      <header className="h-14 border-b border-b-outline-varient text-on-surface-heading">
        {heading}
        <IconTarget hover="" icon={<MdClose size={24} />} />
      </header>
      {children}
    </dialog>
  );
};

export default BottomSheet;
