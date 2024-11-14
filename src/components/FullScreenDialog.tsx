import { ReactNode, useEffect } from "react";
import IconTarget from "./IconTarget";
import { MdClose } from "react-icons/md";

type FullScreenDialogProps = {
  heading: string;
  children: ReactNode;
  height?: string;
  onClickClose: () => void;
  id: string;
};

const FullScreenDialog = ({
  heading,
  children,
  id,
  onClickClose,
}: FullScreenDialogProps) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "auto";
    };
  });

  return (
    <div id={id} className="fixed z-20 inset-0 overflow-y-auto">
      <section
        className={`min-h-screen flex flex-col bg-surface-container-lowest w-full overflow-hidden`}
      >
        <header className="relative font-semibold font-display text-on-surface-heading text-xl flex justify-center items-center h-12 border-b border-b-outline-varient bg-surface-container-lowest">
          <div className="absolute left-0">
            <IconTarget
              handleClick={onClickClose}
              hover=""
              color=""
              icon={<MdClose size={24} />}
            />
          </div>

          {heading}
        </header>
        {children}
      </section>
    </div>
  );
};

export default FullScreenDialog;
