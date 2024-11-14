import FullScreenDialog from "@/components/FullScreenDialog";
import React, { Context, useContext, useState } from "react";
import Switch from "@/components/buttons/Switch";
import { CRYPTO_TABLE_HEADINGS } from "@/data/table";
import DropDown from "@/components/buttons/DropDown";
import OutlineButton from "@/components/buttons/OutlineButton";
import { MdRestartAlt } from "react-icons/md";
import DraggableTableColumns from "./DraggableTableColumns";
import { InitContextState } from "@/app/context/CryptoTableContext";
import TableLayouts from "./TableLayouts";
import FilledButton from "./buttons/FilledButton";

type CustomizeTableFullScreenDialogProps = {
  heading: string;
  onClickClose: () => void;
  context: Context<InitContextState>;
  id: string;
};

const CustomizeTableFullScreenDialog = ({
  heading,
  onClickClose,
  context,
  id,
}: CustomizeTableFullScreenDialogProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  const menuId = "customize_crypto_table_menu";

  const {
    localStorage: [tableColumnState, setTableColumnState],
    reducer: [state, dispatch],
  } = useContext(context);
  const handleSwitchClick = (headingName: string, checked?: boolean) => {
    if (checked)
      dispatch({
        type: "UPDATE_VIRTUAL",
        payload: { headingName, updateType: "DELETE" },
      });
    else {
      dispatch({
        type: "UPDATE_VIRTUAL",
        payload: {
          headingName,
          updateType: "ADD",
        },
      });
    }
  };

  return (
    <FullScreenDialog id={id} heading={heading} onClickClose={onClickClose}>
      <div className="p-3">
        <div className="font-medium font-body-l mb-6">
          <span className="px-1 py-[2px] mr-1 rounded bg-surface-container-normal ">
            {state.virtualState.selectedMetrics.length}/{state.totalMetrics}
          </span>
          metrics selected
        </div>
        <div className="flex justify-between mb-4">
          <DropDown
            id={menuId}
            toggleVisibility={toggleMenu}
            isOpen={isOpen}
            style={{
              zIndex: "30",
              width: "8rem",
              paddingLeft: "0.5rem",
              paddingRight: "0.25rem",
            }}
            label={state.virtualState.currentLayout}
          >
            <TableLayouts id={menuId} onClickClose={toggleMenu} />
          </DropDown>
          <OutlineButton
            style={{
              height: "2rem",
              padding: "0 1rem 0 0.5rem",
              gap: "4px",
            }}
            disabledStyle={{
              borderColor: "var(--color-state-disabled)",
              color: "var(--color-on-disabled)",
              height: "2rem",
              padding: "0 1rem 0 0.5rem",
              gap: "4px",
            }}
            disabled={state.virtualState.currentLayout === state.initialLayout}
            label="Reset"
            leadingIcon={<MdRestartAlt size={18} />}
            handleClick={() => {
              dispatch({
                type: "UPDATE_VIRTUAL",
                payload: {
                  updateType: "RESET",
                },
              });
            }}
          />
        </div>
        <DraggableTableColumns />
        <div className=" flex flex-col sm:flex-row mt-6">
          <div className="flex flex-col gap-3 border-b border-b-outline-varient pb-3 sm:pb-0 sm:pr-3 sm:border-r sm:border-b-0 sm:border-r-outline-varient sm:flex-1">
            <span className="font-body-s text-on-surface-body-varient-low">
              Price Change
            </span>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                {CRYPTO_TABLE_HEADINGS["1H%"]}{" "}
                <Switch
                  handleClick={handleSwitchClick}
                  name="heading"
                  value={CRYPTO_TABLE_HEADINGS["1H%"]}
                  checked={state.virtualState.selectedMetrics.includes(
                    CRYPTO_TABLE_HEADINGS["1H%"]
                  )}
                />
              </div>
              <div className="flex items-center justify-between">
                {CRYPTO_TABLE_HEADINGS["24H%"]}{" "}
                <Switch
                  handleClick={handleSwitchClick}
                  name="heading"
                  value={CRYPTO_TABLE_HEADINGS["24H%"]}
                  checked={state.virtualState.selectedMetrics.includes(
                    CRYPTO_TABLE_HEADINGS["24H%"]
                  )}
                />
              </div>
              <div className="flex items-center justify-between">
                {CRYPTO_TABLE_HEADINGS["7D%"]}{" "}
                <Switch
                  handleClick={handleSwitchClick}
                  name="heading"
                  value={CRYPTO_TABLE_HEADINGS["7D%"]}
                  checked={state.virtualState.selectedMetrics.includes(
                    CRYPTO_TABLE_HEADINGS["7D%"]
                  )}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-b border-b-outline-varient sm:border-b-0 sm:border-r sm:border-r-outline-varient py-3 sm:py-0 sm:px-3 sm:flex-1">
            <span className="font-body-s text-on-surface-body-varient-low">
              Analytics
            </span>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                {CRYPTO_TABLE_HEADINGS.MARKETCAP}
                <Switch
                  handleClick={handleSwitchClick}
                  name="heading"
                  value={CRYPTO_TABLE_HEADINGS.MARKETCAP}
                  checked={state.virtualState.selectedMetrics.includes(
                    CRYPTO_TABLE_HEADINGS.MARKETCAP
                  )}
                />
              </div>
              <div className="flex items-center justify-between">
                {CRYPTO_TABLE_HEADINGS["VOLUME(24H)"]}
                <Switch
                  handleClick={handleSwitchClick}
                  name="heading"
                  value={CRYPTO_TABLE_HEADINGS["VOLUME(24H)"]}
                  checked={state.virtualState.selectedMetrics.includes(
                    CRYPTO_TABLE_HEADINGS["VOLUME(24H)"]
                  )}
                />
              </div>
              <div className="flex items-center justify-between gap-2">
                {CRYPTO_TABLE_HEADINGS.CIRCULATING_SUPPLY}
                <Switch
                  handleClick={handleSwitchClick}
                  name="heading"
                  value={CRYPTO_TABLE_HEADINGS.CIRCULATING_SUPPLY}
                  checked={state.virtualState.selectedMetrics.includes(
                    CRYPTO_TABLE_HEADINGS.CIRCULATING_SUPPLY
                  )}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3  pt-3 sm:pt-0 sm:pl-3 sm:flex-1">
            <span className="font-body-s text-on-surface-body-varient-low">
              Chart
            </span>

            <div className="flex items-center justify-between">
              {CRYPTO_TABLE_HEADINGS.LAST_7_DAYS}{" "}
              <Switch
                handleClick={handleSwitchClick}
                name="heading"
                value={CRYPTO_TABLE_HEADINGS.LAST_7_DAYS}
                checked={state.virtualState.selectedMetrics.includes(
                  CRYPTO_TABLE_HEADINGS.LAST_7_DAYS
                )}
              />
            </div>
          </div>
        </div>
        <div className="flex justify-end pt-12 pb-6">
          <FilledButton
            handleClick={() => {
              dispatch({
                type:
                  state.virtualState.currentLayout === "All"
                    ? "ALL"
                    : state.virtualState.currentLayout === "Compact"
                    ? "COMPACT"
                    : "CUSTOM",
                payload: { setTableColumnState },
              });
              onClickClose();
            }}
            disabled={state.virtualState.currentLayout === state.initialLayout}
            label={"Apply Changes"}
          />
        </div>
      </div>
    </FullScreenDialog>
  );
};

export default CustomizeTableFullScreenDialog;
