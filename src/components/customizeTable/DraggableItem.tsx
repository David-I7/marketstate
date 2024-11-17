import { MdDragIndicator, MdDeleteOutline } from "react-icons/md";
import {
  handleDragEnd,
  handleDragStart,
  handleTouchCancel,
  handleTouchEnd,
  handleTouchStart,
} from "@/utils/events";
import { DispatchCustomize } from "@/app/context/CryptoTableContext";

type DraggableItemProps = {
  draggable?: boolean;
  headingName: string;
  handleDelete?: (headingName: string) => void;
  dispatch?: DispatchCustomize;
};

const DraggableItem = ({
  draggable = true,
  headingName,
  handleDelete,
  dispatch,
}: DraggableItemProps) => {
  return (
    <>
      {draggable && (
        <li
          onTouchStart={(e) => handleTouchStart(e)}
          onTouchEnd={(e) => handleTouchEnd(e, dispatch!)}
          onTouchCancel={(e) => handleTouchCancel(e, dispatch!)}
          data-heading={headingName}
          onDragStart={handleDragStart}
          onDragEnd={(e) => handleDragEnd(e, dispatch!)}
          className={`draggable bg-surface-container-lowest flex rounded relative h-8 px-2 justify-between items-center`}
          draggable={true}
        >
          <div className="flex items-center gap-1">
            <MdDragIndicator className="drag-cursor" size={18} />
            {headingName}
          </div>

          <MdDeleteOutline
            onClick={() => {
              handleDelete?.(headingName);
            }}
            className="cursor-pointer"
            size={18}
          />
        </li>
      )}
      {!draggable && (
        <li
          className={`text-disabled bg-surface-container-lowest flex rounded relative h-8 px-2 justify-between items-center`}
        >
          <div className="flex items-center gap-1">
            <MdDragIndicator size={18} />
            {headingName}
          </div>
        </li>
      )}
    </>
  );
};

export default DraggableItem;
