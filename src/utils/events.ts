import { MouseEvent, RefObject, WheelEvent } from "react";

export const handleWheel = <T extends HTMLElement, U extends HTMLElement>(
  e: WheelEvent<T>,
  scrollableRef: RefObject<T>,
  nextRef: RefObject<U>,
  prevRef: RefObject<U>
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
  scrollableRef: RefObject<T>,
  nextRef: RefObject<U>,
  prevRef: RefObject<U>,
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

  console.log(minScroll, newScrollPosition);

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
  scrollableRef: RefObject<T>,
  nextRef: RefObject<U>,
  prevRef: RefObject<U>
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

  // in between if I got from large to small set the arrows

  setArrowVisibilty(scrollableRef, nextRef, prevRef, currentScrollPosition);
};

export const handlePreviousWheel = <
  T extends HTMLElement,
  U extends HTMLElement
>(
  e: MouseEvent<T>,
  scrollableRef: RefObject<T>,
  nextRef: RefObject<U>,
  prevRef: RefObject<U>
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

  if (currentScroll - previousScrollAmount > maxScroll) {
    newScrollPosition = maxScroll;
  } else if (currentScroll - previousScrollAmount < maxScroll) {
    newScrollPosition = currentScroll - previousScrollAmount;
  }

  setArrowVisibilty(scrollableRef, nextRef, prevRef, newScrollPosition!);

  scrollableRef.current!.style.transform = `translateX(${newScrollPosition}px)`;
  scrollableRef.current!.dataset.scrollPosition = `${newScrollPosition}`;
};
export const handleNextWheel = <T extends HTMLElement, U extends HTMLElement>(
  e: MouseEvent<T>,
  scrollableRef: RefObject<T>,
  nextRef: RefObject<U>,
  prevRef: RefObject<U>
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

  if (currentScroll - nextScrollAmount < minScroll) {
    newScrollPosition = minScroll;
  } else if (currentScroll - nextScrollAmount > minScroll) {
    newScrollPosition = currentScroll - nextScrollAmount;
  }

  setArrowVisibilty(scrollableRef, nextRef, prevRef, newScrollPosition!);

  scrollableRef.current!.style.transform = `translateX(${newScrollPosition}px)`;
  scrollableRef.current!.dataset.scrollPosition = `${newScrollPosition}`;
};
