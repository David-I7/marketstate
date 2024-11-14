import Link from "next/link";
import Menu from "../Menu";

type PerPageListProps = {
  perPage: number;
  id: string;
  onClickClose: () => void;
  category: string;
  handleConfirmedSelection: (per_page: number, category: string) => void;
};

const PerPageList = ({
  perPage,
  id,
  onClickClose,
  handleConfirmedSelection,
  category,
}: PerPageListProps) => {
  const selectedStyles = "bg-secondary text-on-secondary";

  return (
    <Menu style={{ minWidth: "100%" }} id={id} onClickClose={onClickClose}>
      <ul className="font-body-s p-2">
        <li>
          <button
            className={`${
              perPage === 25 ? selectedStyles : "bg-surface-container-normal"
            } hover:brightness-85 cursor-pointer rounded-lg h-8 flex w-full items-center justify-center`}
            onClick={() => {
              handleConfirmedSelection(25, category);
              onClickClose();
            }}
          >
            25
          </button>
        </li>
        <li>
          <button
            className={`${
              perPage === 50 ? selectedStyles : "bg-surface-container-normal"
            } hover:brightness-85 cursor-pointer rounded-lg h-8 flex w-full items-center justify-center`}
            onClick={() => {
              handleConfirmedSelection(50, category);
              onClickClose();
            }}
          >
            50
          </button>
        </li>
        <li>
          <button
            className={`${
              perPage === 100 ? selectedStyles : "bg-surface-container-normal"
            } hover:brightness-85 cursor-pointer rounded-lg h-8 flex w-full items-center justify-center `}
            onClick={() => {
              handleConfirmedSelection(100, category);
              onClickClose();
            }}
          >
            100
          </button>
        </li>
      </ul>
    </Menu>
  );
};

export default PerPageList;
