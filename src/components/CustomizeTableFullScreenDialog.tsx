import FullScreenDialog from "@/components/FullScreenDialog";
import React, { useContext } from "react";
import Switch from "@/components/Switch";
import { WindowContext } from "@/context/WindowContext";
import DropDown from "@/components/DropDown";
import OutlineButton from "@/components/OutlineButton";
import { MdRestartAlt } from "react-icons/md";
import DraggableTableColumns from "./DraggableTableColumns";

type CustomizeTableFullScreenDialogProps = {
  heading: string;
  onClickClose: () => void;
};

const CustomizeTableFullScreenDialog = ({
  heading,
  onClickClose,
}: CustomizeTableFullScreenDialogProps) => {
  const size = useContext(WindowContext);
  const metricsSelected = 5;
  const totalMetrics = 10;

  return (
    <FullScreenDialog heading={heading} onClickClose={onClickClose}>
      <div className="font-medium font-body-l">
        <span className="px-1 py-[2px] rounded bg-surface-container-normal ">
          {metricsSelected}/{totalMetrics}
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
          style={{ height: "2rem", padding: "0 1rem 0 0.5rem" }}
          label="Reset"
          leadingIcon={<MdRestartAlt size={18} />}
        />
      </div>
      <DraggableTableColumns />

      <Switch />
    </FullScreenDialog>
  );
};

export default CustomizeTableFullScreenDialog;
