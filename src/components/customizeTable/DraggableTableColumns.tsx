import React, { TouchEvent, useEffect, useRef } from "react";
import { handleDragOver, handleTouchMove } from "@/utils/events";
import { CRYPTO_TABLE_HEADINGS } from "@/data/table";
import DraggableItem from "./DraggableItem";
import { useContext } from "react";
import { CryptoTableContext } from "@/app/context/CryptoTableContext";

const DraggableTableColumns = () => {
  const touchContainer = useRef<HTMLOListElement>(null);
  const {
    reducer: [state, dispatch],
  } = useContext(CryptoTableContext);
  const handleDelete = (headingName: string) => {
    dispatch({
      type: "UPDATE_VIRTUAL",
      payload: { updateType: "DELETE", headingName },
    });
  };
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
        <DraggableItem
          key={`draggable_${CRYPTO_TABLE_HEADINGS.NAME}`}
          headingName={CRYPTO_TABLE_HEADINGS.NAME}
          draggable={false}
        />
        <DraggableItem
          key={`draggable_${CRYPTO_TABLE_HEADINGS.PRICE}`}
          headingName={CRYPTO_TABLE_HEADINGS.PRICE}
          draggable={false}
        />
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
