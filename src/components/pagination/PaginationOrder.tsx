import React from "react";
import PaginationLink from "./PaginationLink";

type PaginationOrderProps = {
  page: number;
  totalPages: number;
  perPage: number;
  category?: string;
  pathName: string;
};

const PaginationOrder = ({
  page,
  totalPages,
  perPage,
  category,
  pathName,
}: PaginationOrderProps) => {
  const NEXT_PAGE = page + 1 > totalPages ? totalPages : page + 1;
  const NEXT_DISABLED = page + 1 > totalPages;
  const BACK_PAGE = page - 1 < 1 ? 1 : page - 1;
  const BACK_DISABLED = page - 1 < 1;

  const backIndex = page - 1;
  const nextIndex = page + 1;
  console.log(page, NEXT_PAGE, page + 1, totalPages, totalPages);

  const PaginationOrder: React.ReactNode[] = [];

  if (page === 1 && totalPages === 1) return PaginationOrder;

  if (totalPages <= 5) {
    for (let i = 1; i <= totalPages; i++) {
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          pageNumber={i}
          key={i}
          selected={i === page}
        />
      );
    }
  } else if (page > 3 && page < totalPages - 2) {
    PaginationOrder.push(
      <PaginationLink
        pathName={pathName}
        category={category}
        perPage={perPage}
        key={1}
        pageNumber={1}
      />
    );
    PaginationOrder.push(
      <PaginationLink
        pathName={pathName}
        category={category}
        perPage={perPage}
        key={"MORE1"}
        type={"MORE"}
      />
    );
    PaginationOrder.push(
      <PaginationLink
        pathName={pathName}
        category={category}
        perPage={perPage}
        key={backIndex}
        pageNumber={backIndex}
      />
    );
    PaginationOrder.push(
      <PaginationLink
        pathName={pathName}
        category={category}
        perPage={perPage}
        key={page}
        pageNumber={page}
        selected={true}
      />
    );
    PaginationOrder.push(
      <PaginationLink
        pathName={pathName}
        category={category}
        perPage={perPage}
        key={nextIndex}
        pageNumber={nextIndex}
      />
    );
    PaginationOrder.push(
      <PaginationLink
        pathName={pathName}
        category={category}
        perPage={perPage}
        key={"MORE2"}
        type={"MORE"}
      />
    );
    PaginationOrder.push(
      <PaginationLink
        pathName={pathName}
        category={category}
        perPage={perPage}
        key={totalPages}
        pageNumber={totalPages}
      />
    );
  } else if (page > 3 && page <= totalPages) {
    PaginationOrder.push(
      <PaginationLink
        pathName={pathName}
        category={category}
        perPage={perPage}
        key={1}
        pageNumber={1}
      />
    );
    PaginationOrder.push(
      <PaginationLink
        pathName={pathName}
        category={category}
        perPage={perPage}
        key={"MORE1"}
        type={"MORE"}
      />
    );

    if (page === totalPages - 2) {
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={backIndex}
          pageNumber={backIndex}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={page}
          pageNumber={page}
          selected={true}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={nextIndex}
          pageNumber={nextIndex}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={totalPages}
          pageNumber={totalPages}
        />
      );
    } else if (page === totalPages - 1) {
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={backIndex - 1}
          pageNumber={backIndex - 1}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={backIndex}
          pageNumber={backIndex}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={page}
          pageNumber={page}
          selected={true}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={totalPages}
          pageNumber={totalPages}
        />
      );
    } else if (page === totalPages) {
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={backIndex - 2}
          pageNumber={backIndex - 2}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={backIndex - 1}
          pageNumber={backIndex - 1}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={backIndex}
          pageNumber={backIndex}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={page}
          pageNumber={page}
          selected={true}
        />
      );
    }
  } else if (page <= 3 && totalPages > 5) {
    if (page === 3) {
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={1}
          pageNumber={1}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={backIndex}
          pageNumber={backIndex}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={page}
          pageNumber={page}
          selected={true}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={nextIndex}
          pageNumber={nextIndex}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={"MORE2"}
          type={"MORE"}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={totalPages}
          pageNumber={totalPages}
        />
      );
    } else if (page === 2) {
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={1}
          pageNumber={1}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={page}
          pageNumber={page}
          selected={true}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={nextIndex}
          pageNumber={nextIndex}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={nextIndex + 1}
          pageNumber={nextIndex + 1}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={"MORE2"}
          type={"MORE"}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={totalPages}
          pageNumber={totalPages}
        />
      );
    } else if (page === 1) {
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={page}
          pageNumber={page}
          selected={true}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={nextIndex}
          pageNumber={nextIndex}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={nextIndex + 1}
          pageNumber={nextIndex + 1}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={nextIndex + 2}
          pageNumber={nextIndex + 2}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={"MORE2"}
          type={"MORE"}
        />
      );
      PaginationOrder.push(
        <PaginationLink
          pathName={pathName}
          category={category}
          perPage={perPage}
          key={totalPages}
          pageNumber={totalPages}
        />
      );
    }
  }

  //last portion

  PaginationOrder.push(
    <PaginationLink
      pathName={pathName}
      category={category}
      perPage={perPage}
      nextPage={{ pageNumber: NEXT_PAGE, disabled: NEXT_DISABLED }}
      key={"NEXT"}
      type="NEXT"
    />
  );
  PaginationOrder.splice(
    0,
    0,
    <PaginationLink
      pathName={pathName}
      category={category}
      perPage={perPage}
      backPage={{ pageNumber: BACK_PAGE, disabled: BACK_DISABLED }}
      key={"BACK"}
      type="BACK"
    />
  );

  return PaginationOrder;
};

export default PaginationOrder;
