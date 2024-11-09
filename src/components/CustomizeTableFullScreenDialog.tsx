import FullScreenDialog from "@/components/FullScreenDialog";
import React, { useContext } from "react";
import Switch from "@/components/Switch";
import { CRYPTO_TABLE_HEADINGS } from "@/data/table";
import DropDown from "@/components/DropDown";
import OutlineButton from "@/components/OutlineButton";
import { MdRestartAlt } from "react-icons/md";
import DraggableTableColumns from "./DraggableTableColumns";
import { CryptoTableContext } from "@/app/context/CryptoTableContext";

type CustomizeTableFullScreenDialogProps = {
  heading: string;
  onClickClose: () => void;
};

const CustomizeTableFullScreenDialog = ({
  heading,
  onClickClose,
}: CustomizeTableFullScreenDialogProps) => {
  const [state, dispatch] = useContext(CryptoTableContext);

  return (
    <FullScreenDialog heading={heading} onClickClose={onClickClose}>
      <div className="font-medium font-body-l">
        <span className="px-1 py-[2px] rounded bg-surface-container-normal ">
          {state.totalSelectedColumns}/{state.totalColumns}
        </span>
        metrics selected
      </div>
      <div className="flex justify-between">
        <DropDown
          style={{
            width: "8rem",
            paddingLeft: "0.5rem",
            paddingRight: "0.25rem",
          }}
          label="Compact"
        >
          {<div></div>}
        </DropDown>
        <OutlineButton
          style={{
            height: "2rem",
            padding: "0 1rem 0 0.5rem",
            fontSize: "14px",
            gap: "4px",
          }}
          label="Reset"
          leadingIcon={<MdRestartAlt size={18} />}
        />
      </div>
      <DraggableTableColumns />
      <div className="p-3 flex flex-col sm:flex-row ">
        <div className="flex flex-col gap-3 border-b border-b-outline-varient pb-3 sm:pb-0 sm:pr-3 sm:border-r sm:border-b-0 sm:border-r-outline-varient sm:flex-1">
          <span className="font-body-s text-on-surface-body-varient-low">
            Price Change
          </span>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              {CRYPTO_TABLE_HEADINGS["1H%"]}{" "}
              <Switch
                checked={state.selectedColumnsNames.includes(
                  CRYPTO_TABLE_HEADINGS["1H%"]
                )}
              />
            </div>
            <div className="flex items-center justify-between">
              {CRYPTO_TABLE_HEADINGS["24H%"]}{" "}
              <Switch
                checked={state.selectedColumnsNames.includes(
                  CRYPTO_TABLE_HEADINGS["24H%"]
                )}
              />
            </div>
            <div className="flex items-center justify-between">
              {CRYPTO_TABLE_HEADINGS["7D%"]}{" "}
              <Switch
                checked={state.selectedColumnsNames.includes(
                  CRYPTO_TABLE_HEADINGS["7D%"]
                )}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3  border-b border-b-outline-varient sm:border-b-0 sm:border-r sm:border-r-outline-varient py-3 sm:py-0 sm:px-3 sm:flex-1">
          <span className="font-body-s text-on-surface-body-varient-low">
            Chart
          </span>

          <div className="flex items-center justify-between">
            {CRYPTO_TABLE_HEADINGS.LAST_7_DAYS}{" "}
            <Switch
              checked={state.selectedColumnsNames.includes(
                CRYPTO_TABLE_HEADINGS.LAST_7_DAYS
              )}
            />
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-3 sm:pt-0 sm:pl-3 sm:flex-1">
          <span className="font-body-s text-on-surface-body-varient-low">
            Analytics
          </span>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              {CRYPTO_TABLE_HEADINGS.MARKETCAP}
              <Switch
                checked={state.selectedColumnsNames.includes(
                  CRYPTO_TABLE_HEADINGS.MARKETCAP
                )}
              />
            </div>
            <div className="flex items-center justify-between">
              {CRYPTO_TABLE_HEADINGS["VOLUME(24H)"]}
              <Switch
                checked={state.selectedColumnsNames.includes(
                  CRYPTO_TABLE_HEADINGS["VOLUME(24H)"]
                )}
              />
            </div>
            <div className="flex items-center justify-between">
              {CRYPTO_TABLE_HEADINGS.CIRCULATING_SUPPLY}
              <Switch
                checked={state.selectedColumnsNames.includes(
                  CRYPTO_TABLE_HEADINGS.CIRCULATING_SUPPLY
                )}
              />
            </div>
            <div className="flex items-center justify-between">
              {CRYPTO_TABLE_HEADINGS.LAST_7_DAYS}
              <Switch
                checked={state.selectedColumnsNames.includes(
                  CRYPTO_TABLE_HEADINGS.LAST_7_DAYS
                )}
              />
            </div>
          </div>
        </div>
      </div>
      <Switch />
    </FullScreenDialog>
  );
};

export default CustomizeTableFullScreenDialog;
