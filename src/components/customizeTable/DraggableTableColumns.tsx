import React, { TouchEvent, useEffect, useRef } from "react";
import { handleDragOver, handleTouchMove } from "@/utils/events";
import DraggableItem from "./DraggableItem";
import { useContext } from "react";
import { InitContextState } from "@/app/context/CryptoTableContext";

const DraggableTableColumns = ({
  context,
  handleDelete,
  tableHeadings,
  FixedColKeys,
}: {
  context: React.Context<InitContextState>;
  handleDelete: (headingName: string) => void;
  tableHeadings: { [index: string]: string };
  FixedColKeys: string[];
}) => {
  const touchContainer = useRef<HTMLOListElement>(null);
  const {
    reducer: [state, dispatch],
  } = useContext(context);

  const animatedContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const touchContainerCurrent = touchContainer.current!;
    const handleTouchRef = (e: Event) =>
      handleTouchMove(e as unknown as TouchEvent<HTMLOListElement>);
    touchContainerCurrent.addEventListener("touchmove", handleTouchRef, {
      passive: false,
    });
    return () => {
      touchContainerCurrent.removeEventListener("touchmove", handleTouchRef);
    };
  }, []);

  useEffect(() => {
    const offset = 64;
    const content = animatedContainer.current!.lastElementChild!;
    const contentHeight = content!.scrollHeight + offset;
    animatedContainer.current!.style.height = `${contentHeight}px`;
  }, [state.virtualState.selectedMetrics]);

  return (
    <div
      ref={animatedContainer}
      className="flex flex-col gap-3 bg-surface-container-normal p-3 rounded-xl pb-4 transition-[height]"
    >
      Your table
      <ol
        ref={touchContainer}
        onDragOver={(e) => handleDragOver(e)}
        className="content flex flex-col gap-2 font-body-s"
      >
        {FixedColKeys.map((key) => {
          return (
            <DraggableItem
              key={`draggable_${tableHeadings[key]}`}
              headingName={tableHeadings[key]}
              draggable={false}
            />
          );
        })}

        {state.virtualState.selectedMetrics.map((name) => (
          <DraggableItem
            key={`draggable_${name}`}
            handleDelete={handleDelete}
            headingName={name}
            dispatch={dispatch}
          />
        ))}
      </ol>
    </div>
  );
};

export default DraggableTableColumns;
