import { useContext } from "react";
import { CryptoTableContext } from "@/app/context/CryptoTableContext";
import Scrim from "../Scrim";

const TableLayouts = ({
  onClickClose,
  id,
}: {
  id: string;
  onClickClose: () => void;
}) => {
  const {
    localStorage: [tableColumnState, setTableColumnState],
    reducer: [state, dispatch],
  } = useContext(CryptoTableContext);

  const selectedStyles = "bg-secondary text-on-secondary";
  const handleLayoutChange = (presetName: "All" | "Custom" | "Compact") => {
    dispatch({
      type: "UPDATE_VIRTUAL",
      payload: {
        updateType: "DEFAULTS",
        presetName,
        tableColumnState,
      },
    });
  };
  return (
    <>
      <ul
        id={id}
        className="absolute w-full p-2 bg-surface-container-normal z-30 rounded-lg shadow-level-2 font-body-s -bottom-2 translate-y-full"
      >
        <li
          onClick={() => {
            onClickClose();
            handleLayoutChange("All");
          }}
          className={`${
            state.virtualState.currentLayout === "All"
              ? selectedStyles
              : "bg-surface-container-normal"
          } flex items-center h-8 px-2 hover:brightness-85 rounded-lg cursor-pointer`}
        >
          All
        </li>
        <li
          onClick={() => {
            onClickClose();
            handleLayoutChange("Compact");
          }}
          className={`${
            state.virtualState.currentLayout === "Compact"
              ? selectedStyles
              : "bg-surface-container-normal"
          } flex items-center h-8 px-2 hover:brightness-85 rounded-lg cursor-pointer`}
        >
          Compact
        </li>
        <li
          onClick={() => {
            onClickClose();
            handleLayoutChange("Custom");
          }}
          className={`${
            state.virtualState.currentLayout === "Custom"
              ? selectedStyles
              : "bg-surface-container-normal"
          } flex items-center h-8 px-2 hover:brightness-85 rounded-lg cursor-pointer`}
        >
          Custom
        </li>
      </ul>
      <Scrim
        style={{ backgroundColor: "transparent" }}
        onClickClose={onClickClose}
      />
    </>
  );
};

export default TableLayouts;
