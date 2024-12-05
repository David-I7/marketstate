import { ReactNode } from "react";
import { MdClose } from "react-icons/md";
import IconTarget from "../IconTarget";
import Scrim from "../Scrim";
import { createPortal } from "react-dom";

type BottomSheetProps = {
  id: string;
  heading: ReactNode;
  children: ReactNode;
  height?: string;
  onClickClose: () => void;
};

const BottomSheet = ({
  heading,
  children,
  height = "50vh",
  onClickClose,
  id,
}: BottomSheetProps) => {
  return (
    <>
      <div
        id={id}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClickClose();
        }}
        className="fixed z-30 bottom-0 left-0 right-0"
      >
        <section
          style={{ height: height }}
          className={`flex flex-col mx-auto rounded-tr-3xl rounded-tl-3xl bg-surface-container-lowest w-full max-w-[640px] overflow-hidden`}
        >
          <header className="relative font-semibold font-display text-on-surface-heading text-xl flex justify-center items-center h-12 border-b border-b-outline-varient bg-surface-container-lowest">
            {heading}

            <div className="absolute right-3">
              <IconTarget
                handleClick={onClickClose}
                hover=""
                color=""
                icon={<MdClose size={24} />}
              />
            </div>
          </header>
          {children}
        </section>
      </div>
      {createPortal(<Scrim onClickClose={onClickClose} />, document.body)}
    </>
  );
};

export default BottomSheet;
