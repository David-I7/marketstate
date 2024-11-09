import { MdDragIndicator, MdDeleteOutline } from "react-icons/md";
import { handleDragEnd, handleDragStart } from "@/utils/events";

type DraggableItemProps = {
  draggable?: boolean;
  label: string;
};

const DraggableItem = ({ draggable = true, label }: DraggableItemProps) => {
  return (
    <>
      {draggable && (
        <li
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
          className={`draggable bg-surface-container-lowest flex rounded relative h-8 px-2 justify-between items-center`}
          draggable={true}
        >
          <div className="flex items-center gap-1">
            <MdDragIndicator className="drag-cursor" size={18} />
            {label}
          </div>

          <MdDeleteOutline size={18} />
        </li>
      )}
      {!draggable && (
        <li
          className={`text-disabled bg-surface-container-lowest flex rounded relative h-8 px-2 justify-between items-center`}
        >
          <div className="flex items-center gap-1">
            <MdDragIndicator size={18} />
            {label}
          </div>
        </li>
      )}
    </>
  );
};

export default DraggableItem;
