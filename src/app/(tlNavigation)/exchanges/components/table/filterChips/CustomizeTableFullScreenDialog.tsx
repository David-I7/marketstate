import DropDown from "@/components/buttons/DropDown";
import OutlineButton from "@/components/buttons/OutlineButton";
import DraggableTableColumns from "@/components/customizeTable/DraggableTableColumns";
import TableLayouts from "@/components/customizeTable/TableLayouts";
import React, { useCallback, useContext, useState } from "react";
import { MdRestartAlt } from "react-icons/md";
import {
  ExchangeCompactHeadingsKeys,
  ExchangeContext,
} from "../../../context/ExchangeTableContext";
import { EXCHANGE_TABLE_HEADINGS } from "@/data/table/exchangeTable";
import Switch from "@/components/buttons/Switch";
import FilledButton from "@/components/buttons/FilledButton";

const CustomizeTableFullScreenDialog = ({
  onClickClose,
}: {
  onClickClose: () => void;
}) => {
  const {
    reducer: [state, dispatch],
    localStorage: [tableColumnState, setTableColumnState],
  } = useContext(ExchangeContext);
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };
  const menuId = "customize_exchange_table_menu";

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

  const handleDelete = useCallback((headingName: string) => {
    dispatch({
      type: "UPDATE_VIRTUAL",
      payload: { updateType: "DELETE", headingName },
    });
  }, []);
  return (
    <div className="p-3 md:px-6 md:overflow-y-auto md:h-full">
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
          <TableLayouts
            tableHeadings={EXCHANGE_TABLE_HEADINGS}
            customHeadingKeys={ExchangeCompactHeadingsKeys}
            context={ExchangeContext}
            id={menuId}
            onClickClose={toggleMenu}
          />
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
      <DraggableTableColumns
        FixedColKeys={Object.keys(EXCHANGE_TABLE_HEADINGS).slice(1, 4)}
        tableHeadings={EXCHANGE_TABLE_HEADINGS}
        context={ExchangeContext}
        handleDelete={handleDelete}
      />
      <div className=" flex flex-col sm:flex-row mt-6">
        <div className="flex flex-col gap-3 border-b border-b-outline-varient pb-3 sm:pb-0 sm:pr-3 sm:border-r sm:border-b-0 sm:border-r-outline-varient sm:flex-1">
          <span className="font-body-s text-on-surface-body-varient-low">
            Analytics
          </span>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              {EXCHANGE_TABLE_HEADINGS.SPOT_VOLUME_24H}{" "}
              <Switch
                handleClick={handleSwitchClick}
                name="heading"
                value={EXCHANGE_TABLE_HEADINGS.SPOT_VOLUME_24H}
                checked={state.virtualState.selectedMetrics.includes(
                  EXCHANGE_TABLE_HEADINGS.SPOT_VOLUME_24H
                )}
              />
            </div>
            <div className="flex items-center justify-between">
              {EXCHANGE_TABLE_HEADINGS.WEEKLY_VISITS}{" "}
              <Switch
                handleClick={handleSwitchClick}
                name="heading"
                value={EXCHANGE_TABLE_HEADINGS.WEEKLY_VISITS}
                checked={state.virtualState.selectedMetrics.includes(
                  EXCHANGE_TABLE_HEADINGS.WEEKLY_VISITS
                )}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-3 sm:py-0 sm:px-3 sm:flex-1">
          <span className="font-body-s text-on-surface-body-varient-low">
            Info
          </span>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              {EXCHANGE_TABLE_HEADINGS.FIATS_SUPPORTED}
              <Switch
                handleClick={handleSwitchClick}
                name="heading"
                value={EXCHANGE_TABLE_HEADINGS.FIATS_SUPPORTED}
                checked={state.virtualState.selectedMetrics.includes(
                  EXCHANGE_TABLE_HEADINGS.FIATS_SUPPORTED
                )}
              />
            </div>
            <div className="flex items-center justify-between">
              {EXCHANGE_TABLE_HEADINGS.WEBSITE}
              <Switch
                handleClick={handleSwitchClick}
                name="heading"
                value={EXCHANGE_TABLE_HEADINGS.WEBSITE}
                checked={state.virtualState.selectedMetrics.includes(
                  EXCHANGE_TABLE_HEADINGS.WEBSITE
                )}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-end pt-16 pb-3">
        <FilledButton
          handleClick={() => {
            dispatch({
              type:
                state.virtualState.currentLayout === "All"
                  ? "ALL"
                  : state.virtualState.currentLayout === "Compact"
                  ? "COMPACT"
                  : "CUSTOM",
              payload: {
                setTableColumnState,
                tableHeadings: EXCHANGE_TABLE_HEADINGS,
                customHeadingKeys: ExchangeCompactHeadingsKeys,
              },
            });
            onClickClose();
          }}
          disabled={state.virtualState.currentLayout === state.initialLayout}
          label={"Apply Changes"}
        />
      </div>
    </div>
  );
};

export default CustomizeTableFullScreenDialog;
