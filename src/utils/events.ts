import {
  DragEvent,
  MouseEvent,
  RefObject,
  TouchEvent,
  WheelEvent,
} from "react";
import { DispatchCustomize } from "@/app/context/CryptoTableContext";

export const handleWheel = <T extends HTMLElement, U extends HTMLElement>(
  e: WheelEvent<T>,
  scrollableRef: RefObject<T | null>,
  nextRef: RefObject<U | null>,
  prevRef: RefObject<U | null>
) => {
  const parent = scrollableRef.current!.parentElement!;
  const parentSize = parent.offsetWidth;
  const scrollableSize = scrollableRef.current!.offsetWidth;

  if (parentSize >= scrollableSize) return;

  const minScroll = parentSize - scrollableSize;
  const maxScroll = 0;
  const currentScroll = Number(scrollableRef.current!.dataset.scrollPosition!);

  //Prevent missuse errors
  if (isNaN(currentScroll)) return;

  if (
    currentScroll - e.deltaX > maxScroll ||
    currentScroll - e.deltaX < minScroll
  )
    return;

  const newScrollPosition = currentScroll - e.deltaX;

  setArrowVisibilty(scrollableRef, nextRef, prevRef, newScrollPosition);

  scrollableRef.current!.style.transform = `translateX(${newScrollPosition}px)`;
  scrollableRef.current!.dataset.scrollPosition = `${newScrollPosition}`;
};

export const setArrowVisibilty = <T extends HTMLElement, U extends HTMLElement>(
  scrollableRef: RefObject<T | null>,
  nextRef: RefObject<U | null>,
  prevRef: RefObject<U | null>,
  newScrollPosition: number
) => {
  const parent = scrollableRef.current!.parentElement!;
  const parentSize = parent.offsetWidth;
  const scrollableSize = scrollableRef.current!.offsetWidth;

  if (parentSize >= scrollableSize) {
    nextRef.current?.classList.remove("group-hover:visible");
    prevRef.current?.classList.remove("group-hover:visible");
    return;
  }

  //at this point parent is smaller than scrollable

  const minScroll = parentSize - scrollableSize;
  const maxScroll = 0;

  if (newScrollPosition === maxScroll) {
    prevRef.current?.classList.remove("group-hover:visible");
    nextRef.current?.classList.add("group-hover:visible");
    return;
  }

  if (newScrollPosition === minScroll) {
    prevRef.current?.classList.add("group-hover:visible");
    nextRef.current?.classList.remove("group-hover:visible");
    return;
  }

  prevRef.current?.classList.add("group-hover:visible");
  nextRef.current?.classList.add("group-hover:visible");
};

export const handleCarouselResize = <
  T extends HTMLElement,
  U extends HTMLElement
>(
  e: Event,
  scrollableRef: RefObject<T | null>,
  nextRef: RefObject<U | null>,
  prevRef: RefObject<U | null>
) => {
  const parent = scrollableRef.current!.parentElement!;
  const parentSize = parent.offsetWidth;
  const scrollableSize = scrollableRef.current!.offsetWidth;

  //align to start of carousel if carousel is larger than its items

  if (parentSize >= scrollableSize) {
    scrollableRef.current!.style.transform = `translateX(0px)`;
    scrollableRef.current!.dataset.scrollPosition = "0";
    setArrowVisibilty(scrollableRef, nextRef, prevRef, 0);
  }

  const currentScrollPosition = Number(
    scrollableRef.current!.dataset.scrollPosition
  );
  console.log(currentScrollPosition, scrollableRef);

  //align to end of carousel if end carousel item is visible within carousel

  if (
    parentSize > scrollableSize + currentScrollPosition &&
    parentSize < scrollableSize
  ) {
    const minScroll = parentSize - scrollableSize;
    const newScrollPosition = minScroll;
    scrollableRef.current!.style.transform = `translateX(${newScrollPosition}px)`;
    scrollableRef.current!.dataset.scrollPosition =
      newScrollPosition.toString();
    setArrowVisibilty(scrollableRef, nextRef, prevRef, newScrollPosition);
  }

  // in between if I go from large to small set the arrows

  setArrowVisibilty(scrollableRef, nextRef, prevRef, currentScrollPosition);
};

export const handlePreviousWheel = <
  T extends HTMLElement,
  U extends HTMLElement
>(
  e: MouseEvent<U>,
  scrollableRef: RefObject<T | null>,
  nextRef: RefObject<U | null>,
  prevRef: RefObject<U | null>
) => {
  const parent = scrollableRef.current!.parentElement!;
  const parentSize = parent.offsetWidth;
  const scrollableSize = scrollableRef.current!.offsetWidth;

  if (parentSize >= scrollableSize) return;

  const previousScrollAmount = -320;
  const minScroll = parentSize - scrollableSize;
  const maxScroll = 0;
  const currentScroll = Number(scrollableRef.current!.dataset.scrollPosition!);

  //Prevent missuse errors
  if (isNaN(currentScroll)) return;

  if (currentScroll === maxScroll) return;

  let newScrollPosition: number | undefined;

  if (currentScroll - previousScrollAmount >= maxScroll) {
    newScrollPosition = maxScroll;
  } else if (currentScroll - previousScrollAmount < maxScroll) {
    newScrollPosition = currentScroll - previousScrollAmount;
  }

  setArrowVisibilty(scrollableRef, nextRef, prevRef, newScrollPosition!);

  scrollableRef.current!.style.transform = `translateX(${newScrollPosition}px)`;
  scrollableRef.current!.dataset.scrollPosition = `${newScrollPosition}`;
};
export const handleNextWheel = <T extends HTMLElement, U extends HTMLElement>(
  e: MouseEvent<U>,
  scrollableRef: RefObject<T | null>,
  nextRef: RefObject<U | null>,
  prevRef: RefObject<U | null>
) => {
  const parent = scrollableRef.current!.parentElement!;
  const parentSize = parent.offsetWidth;
  const scrollableSize = scrollableRef.current!.offsetWidth;

  if (parentSize >= scrollableSize) return;

  const nextScrollAmount = 320;
  const minScroll = parentSize - scrollableSize;
  const maxScroll = 0;
  const currentScroll = Number(scrollableRef.current!.dataset.scrollPosition!);

  //Prevent missuse errors
  if (isNaN(currentScroll)) return;

  if (currentScroll === minScroll) return;

  let newScrollPosition: number | undefined;

  if (currentScroll - nextScrollAmount <= minScroll) {
    newScrollPosition = minScroll;
  } else if (currentScroll - nextScrollAmount > minScroll) {
    newScrollPosition = currentScroll - nextScrollAmount;
  }

  setArrowVisibilty(scrollableRef, nextRef, prevRef, newScrollPosition!);

  scrollableRef.current!.style.transform = `translateX(${newScrollPosition}px)`;
  scrollableRef.current!.dataset.scrollPosition = `${newScrollPosition}`;
};

// Drag

export const handleDragStart = <T extends HTMLElement>(e: DragEvent<T>) => {
  e.currentTarget.classList.add("dragging");
};
export const handleDragEnd = <T extends HTMLElement>(
  e: DragEvent<T>,
  dispatch: DispatchCustomize
) => {
  e.currentTarget.classList.remove("dragging");

  const container = e.currentTarget.parentElement!;
  const draggableList = container.querySelectorAll<HTMLLIElement>(".draggable");

  const headingList: string[] = [];
  draggableList.forEach((li) => {
    headingList.push(li.dataset.heading!);
  });

  dispatch({
    type: "UPDATE_VIRTUAL",
    payload: {
      updateType: "ORDER",
      newHeadingOrder: headingList,
    },
  });
};

function getDragBeforeElement<T extends HTMLElement>(
  container: T,
  mouseY: number
) {
  const draggableElements = container.querySelectorAll(
    ".draggable:not(dragging)"
  );

  let closestVal = Number.NEGATIVE_INFINITY;
  let closestElement!: HTMLElement | null;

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

export const handleDragOver = <T extends HTMLElement>(e: DragEvent<T>) => {
  const container = e.currentTarget!;
  const draggedElement = document.querySelector(".draggable.dragging")!;
  const dragBeforeElement = getDragBeforeElement(container, e.clientY);

  if (!dragBeforeElement) {
    container.appendChild(draggedElement);
    return;
  } else {
    container.insertBefore(draggedElement, dragBeforeElement);
  }

  // if (!dragBeforeElement && !insertingElement) {
  //   return;
  // }

  // if (!dragBeforeElement && insertingElement) {
  //   container.lastElementChild!.classList.add("insert-end");
  //   insertingElement.classList.remove("inserting");
  //   return;
  // }

  // if (!insertingElement && dragBeforeElement) {
  //   container.lastElementChild!.classList.remove("insert-end");
  //   dragBeforeElement.classList.add("inserting");
  //   return;
  // }

  // if (
  //   !(insertingElement === dragBeforeElement) &&
  //   insertingElement !== null &&
  //   dragBeforeElement !== null
  // ) {
  //   insertingElement.classList.remove("inserting");
  //   dragBeforeElement.classList.add("inserting");
  // }
};

// Touch

export const handleTouchMove = <T extends HTMLElement>(e: TouchEvent<T>) => {
  e.preventDefault(); //prevents scrolling and click events and page refreshes
  console.log("touching inside");
  const container = e.currentTarget!;
  const draggedElement = container.querySelector(
    ".draggable.dragging"
  ) as HTMLLIElement | null;

  if (!draggedElement) return;

  const dragBeforeElement = getDragBeforeElement(
    container,
    e.targetTouches[0].clientY
  );

  if (!dragBeforeElement) {
    container.appendChild(draggedElement);
    return;
  } else {
    container.insertBefore(draggedElement, dragBeforeElement);
  }
};

export const handleTouchStart = <T extends HTMLElement>(e: TouchEvent<T>) => {
  const draggedElement =
    e.currentTarget.parentElement!.querySelector(".dragging");
  // prevent multiple touches
  if (draggedElement) return;
  e.currentTarget.classList.add("dragging");
};
export const handleTouchEnd = <T extends HTMLElement>(
  e: TouchEvent<T>,
  dispatch: DispatchCustomize
) => {
  e.currentTarget.classList.remove("dragging");

  const container = e.currentTarget.parentElement!;
  const draggableList = container.querySelectorAll<HTMLLIElement>(".draggable");

  const headingList: string[] = [];
  draggableList.forEach((li) => {
    headingList.push(li.dataset.heading!);
  });

  dispatch({
    type: "UPDATE_VIRTUAL",
    payload: {
      updateType: "ORDER",
      newHeadingOrder: headingList,
    },
  });
};
export const handleTouchCancel = <T extends HTMLElement>(
  e: TouchEvent<T>,
  dispatch: DispatchCustomize
) => {
  handleTouchEnd(e, dispatch);
};
