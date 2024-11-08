import { elements } from "chart.js";
import React, { DragEvent } from "react";

const DraggableTableColumns = () => {
  const handleDragStart = <T extends HTMLElement>(e: DragEvent<T>) => {
    e.currentTarget.classList.add("dragging");
  };
  const handleDragEnd = <T extends HTMLElement>(e: DragEvent<T>) => {
    e.currentTarget.classList.remove("dragging");
  };

  function getDragAfterElement<T extends HTMLElement>(
    container: T,
    mouseY: number
  ) {
    const draggableElements = container.querySelectorAll(
      ".draggable:not(dragging)"
    );

    let closestVal = Number.NEGATIVE_INFINITY;
    let closestElement!: HTMLElement;

    draggableElements.forEach((draggable) => {
      const draggablePosition = draggable.getBoundingClientRect();
      const offset =
        mouseY - (draggablePosition.top + draggablePosition.height / 2);

      if (offset > closestVal && offset < 0) {
        closestElement = draggable as HTMLElement;
        closestVal = offset;
      }
    });

    return closestElement;
  }

  return (
    <div
      onDragOver={(e) => {
        const draggedElement = document.querySelector(".draggable.dragging")!;
        const dragAfterElement = getDragAfterElement(
          e.currentTarget,
          e.clientY
        );

        if (!dragAfterElement) {
          e.currentTarget.appendChild(draggedElement);
        } else {
          e.currentTarget.insertBefore(draggedElement, dragAfterElement);
        }
      }}
      className="p-4 flex flex-col gap-2 bg-black"
    >
      <div
        onDragStart={(e) => handleDragStart(e)}
        onDragEnd={(e) => handleDragEnd(e)}
        className="draggable cursor-move bg-white"
        draggable={true}
      >
        1
      </div>
      <div
        onDragStart={(e) => handleDragStart(e)}
        onDragEnd={(e) => handleDragEnd(e)}
        className="draggable cursor-move bg-white"
        draggable={true}
      >
        2
      </div>
      <div
        onDragStart={(e) => handleDragStart(e)}
        onDragEnd={(e) => handleDragEnd(e)}
        className="draggable cursor-move bg-white"
        draggable={true}
      >
        3
      </div>
      <div
        onDragStart={(e) => handleDragStart(e)}
        onDragEnd={(e) => handleDragEnd(e)}
        className="draggable cursor-move bg-white"
        draggable={true}
      >
        4
      </div>
    </div>
  );
};

export default DraggableTableColumns;
