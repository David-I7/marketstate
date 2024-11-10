import { useContext } from "react";
import { CryptoTableContext } from "@/app/context/CryptoTableContext";
import Scrim from "./Scrim";

const TableLayouts = ({ onClickClose }: { onClickClose: () => void }) => {
  const [state, dispatch] = useContext(CryptoTableContext);

  const selectedStyles = "bg-secondary text-on-secondary";
  const handleLayoutChange = (presetName: "All" | "Custom" | "Compact") => {
    dispatch({
      type: "UPDATE_VIRTUAL",
      payload: {
        headingName: "",
        updateType: "DEFAULTS",
        presetName,
      },
    });
  };
  return (
    <>
      <ul className="absolute w-full p-2 bg-surface-container-normal z-20 rounded-lg shadow-level-2 font-body-s -bottom-2 translate-y-full">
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
        {state.initialLayout === "Custom" && (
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
        )}
      </ul>
      <Scrim
        style={{ backgroundColor: "transparent" }}
        onClickClose={onClickClose}
      />
    </>
  );
};

export default TableLayouts;
