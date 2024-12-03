import React from "react";
import PaginationLinkClient from "./PaginationLinkClient";

type PaginationOrderProps = {
  page: number;
  totalPages: number;
  perPage: number;
  handleClick: (page: number) => void;
};

const PaginationOrder = ({
  page,
  totalPages,
  perPage,
  handleClick,
}: PaginationOrderProps) => {
  const NEXT_PAGE = page + 1 > totalPages ? totalPages : page + 1;
  const NEXT_DISABLED = page + 1 > totalPages;
  const BACK_PAGE = page - 1 < 1 ? 1 : page - 1;
  const BACK_DISABLED = page - 1 < 1;

  const backIndex = page - 1;
  const nextIndex = page + 1;

  const PaginationOrder: React.ReactNode[] = [];

  if (page === 1 && totalPages === 1) return PaginationOrder;

  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) {
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          pageNumber={i}
          key={i}
          selected={i === page}
        />
      );
    }
  } else if (page > 3 && page < totalPages - 2) {
    PaginationOrder.push(
      <PaginationLinkClient handleClick={handleClick} key={1} pageNumber={1} />
    );
    PaginationOrder.push(
      <PaginationLinkClient
        handleClick={handleClick}
        key={"MORE1"}
        type={"MORE"}
      />
    );
    PaginationOrder.push(
      <PaginationLinkClient
        handleClick={handleClick}
        key={backIndex}
        pageNumber={backIndex}
      />
    );
    PaginationOrder.push(
      <PaginationLinkClient
        handleClick={handleClick}
        key={page}
        pageNumber={page}
        selected={true}
      />
    );
    PaginationOrder.push(
      <PaginationLinkClient
        handleClick={handleClick}
        key={nextIndex}
        pageNumber={nextIndex}
      />
    );
    PaginationOrder.push(
      <PaginationLinkClient
        handleClick={handleClick}
        key={"MORE2"}
        type={"MORE"}
      />
    );
    PaginationOrder.push(
      <PaginationLinkClient
        handleClick={handleClick}
        key={totalPages}
        pageNumber={totalPages}
      />
    );
  } else if (page > 3 && page <= totalPages) {
    PaginationOrder.push(
      <PaginationLinkClient handleClick={handleClick} key={1} pageNumber={1} />
    );
    PaginationOrder.push(
      <PaginationLinkClient
        handleClick={handleClick}
        key={"MORE1"}
        type={"MORE"}
      />
    );

    if (page === totalPages - 2) {
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={backIndex}
          pageNumber={backIndex}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={page}
          pageNumber={page}
          selected={true}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={nextIndex}
          pageNumber={nextIndex}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={totalPages}
          pageNumber={totalPages}
        />
      );
    } else if (page === totalPages - 1) {
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={backIndex - 1}
          pageNumber={backIndex - 1}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={backIndex}
          pageNumber={backIndex}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={page}
          pageNumber={page}
          selected={true}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={totalPages}
          pageNumber={totalPages}
        />
      );
    } else if (page === totalPages) {
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={backIndex - 2}
          pageNumber={backIndex - 2}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={backIndex - 1}
          pageNumber={backIndex - 1}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={backIndex}
          pageNumber={backIndex}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={page}
          pageNumber={page}
          selected={true}
        />
      );
    }
  } else if (page <= 3 && totalPages > 5) {
    if (page === 3) {
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={1}
          pageNumber={1}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={backIndex}
          pageNumber={backIndex}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={page}
          pageNumber={page}
          selected={true}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={nextIndex}
          pageNumber={nextIndex}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={"MORE2"}
          type={"MORE"}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={totalPages}
          pageNumber={totalPages}
        />
      );
    } else if (page === 2) {
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={1}
          pageNumber={1}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={page}
          pageNumber={page}
          selected={true}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={nextIndex}
          pageNumber={nextIndex}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={nextIndex + 1}
          pageNumber={nextIndex + 1}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={"MORE2"}
          type={"MORE"}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={totalPages}
          pageNumber={totalPages}
        />
      );
    } else if (page === 1) {
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={page}
          pageNumber={page}
          selected={true}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={nextIndex}
          pageNumber={nextIndex}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={nextIndex + 1}
          pageNumber={nextIndex + 1}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={nextIndex + 2}
          pageNumber={nextIndex + 2}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={"MORE2"}
          type={"MORE"}
        />
      );
      PaginationOrder.push(
        <PaginationLinkClient
          handleClick={handleClick}
          key={totalPages}
          pageNumber={totalPages}
        />
      );
    }
  }

  //last portion

  PaginationOrder.push(
    <PaginationLinkClient
      handleClick={handleClick}
      nextPage={{ pageNumber: NEXT_PAGE, disabled: NEXT_DISABLED }}
      key={"NEXT"}
      type="NEXT"
    />
  );
  PaginationOrder.splice(
    0,
    0,
    <PaginationLinkClient
      handleClick={handleClick}
      backPage={{ pageNumber: BACK_PAGE, disabled: BACK_DISABLED }}
      key={"BACK"}
      type="BACK"
    />
  );

  return PaginationOrder;
};

export default PaginationOrder;
