import React from "react";
import PaginationLink from "./PaginationLink";

type PaginationOrderProps = {
  page: number;
  totalPages: number;
};

const PaginationOrder = ({ page, totalPages }: PaginationOrderProps) => {
  const NEXT_PAGE = page + 1 > totalPages ? totalPages : page + 1;
  const NEXT_DISABLED = page + 1 > totalPages;
  const BACK_PAGE = page - 1 < 1 ? 1 : page - 1;
  const BACK_DISABLED = page - 1 < 1;

  const backIndex = page - 1;
  const nextIndex = page + 1;
  console.log(backIndex);

  let PaginationOrder: React.ReactNode[] = [];

  //middle portion

  if (page > 2) {
    PaginationOrder.push(<PaginationLink key={1} pageNumber={1} />);
    if (backIndex === 2) {
      PaginationOrder.push(
        <PaginationLink key={backIndex} pageNumber={backIndex} />
      );
    } else {
      PaginationOrder.push(<PaginationLink key={"MORE1"} type={"MORE"} />);
      PaginationOrder.push(
        <PaginationLink key={backIndex} pageNumber={backIndex} />
      );
    }
  } else if (page === 2) {
    PaginationOrder.push(<PaginationLink key={1} pageNumber={1} />);
  }

  //last portion

  if (page === totalPages) {
    PaginationOrder.push(
      <PaginationLink selected={true} key={page} pageNumber={page} />
    );
  } else if (page === totalPages - 1) {
    PaginationOrder.push(
      <PaginationLink selected={true} key={page} pageNumber={page} />
    );
    PaginationOrder.push(
      <PaginationLink key={totalPages} pageNumber={totalPages} />
    );
  }
  // first portion
  else {
    PaginationOrder.push(
      <PaginationLink selected={true} key={page} pageNumber={page} />
    );

    if (nextIndex === totalPages - 1) {
      PaginationOrder.push(
        <PaginationLink key={nextIndex} pageNumber={nextIndex} />
      );
      PaginationOrder.push(
        <PaginationLink key={totalPages} pageNumber={totalPages} />
      );
    } else {
      PaginationOrder.push(
        <PaginationLink key={nextIndex} pageNumber={nextIndex} />
      );
      PaginationOrder.push(<PaginationLink key={"MORE2"} type={"MORE"} />);
    }
    PaginationOrder.push(
      <PaginationLink key={totalPages} pageNumber={totalPages} />
    );
  }

  PaginationOrder.push(
    <PaginationLink
      nextPage={{ pageNumber: NEXT_PAGE, disabled: NEXT_DISABLED }}
      key={"NEXT"}
      type="NEXT"
    />
  );
  PaginationOrder.splice(
    0,
    0,
    <PaginationLink
      backPage={{ pageNumber: BACK_PAGE, disabled: BACK_DISABLED }}
      key={"BACK"}
      type="BACK"
    />
  );

  return PaginationOrder;
};

export default PaginationOrder;
