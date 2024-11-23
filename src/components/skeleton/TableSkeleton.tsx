import { ReactNode } from "react";

const TableSkeleton = ({
  perPage,
  favorites = true,
}: {
  perPage: number;
  favorites?: boolean;
}) => {
  const TableSkeletonRows: ReactNode[] = [];

  for (let i = 0; i < perPage; i++) {
    TableSkeletonRows.push(
      <TableSkeletonRow favorites={favorites} key={`skeleton_row_${i}`} />
    );
  }

  return (
    <div className="overflow-x-auto max-w-full mx-3 md:mx-6 [@media(min-width:1416px)]:mx-0">
      <table className={`skeleton-table`}>
        <colgroup>
          {favorites && <col className="min-w-10 min-h-10" />}

          <col className="min-w-10 min-h-10" />
          <col className="min-w-[120px] sm:min-w-[200px] lg:min-w-[300px] min-h-10" />
          <col className="min-w-28 min-h-10" />
          <col className="min-w-20 min-h-10" />
          <col className="min-w-20 min-h-10" />
          <col className="min-w-20 min-h-10" />
          <col className="sm:min-w-28 lg:min-w-60 min-h-10" />
          <col className="sm:min-w-28 lg:min-w-60" />
          <col className="sm:min-w-36 lg:min-w-60" />
          <col className="sm:min-w-40 lg:min-w-60" />
        </colgroup>
        <thead>
          <tr className="">
            {favorites && (
              <th>
                <div className="h-8  flex items-center"></div>
              </th>
            )}

            <th>
              <div className="h-8  flex items-center"></div>
            </th>
            <th>
              <div className="h-8 flex items-center"></div>
            </th>
            <th>
              <div className="h-8 flex items-center justify-end"></div>
            </th>
            <th>
              <div className="h-8 flex items-center justify-end"></div>
            </th>
            <th>
              <div className="h-8 flex items-center justify-end"></div>
            </th>
            <th>
              <div className="h-8 flex items-center justify-end"></div>
            </th>
            <th>
              <div className="h-8 flex items-center justify-end"></div>
            </th>
            <th>
              <div className="h-8 flex items-center justify-end"></div>
            </th>
            <th>
              <div className="h-8 flex items-center justify-end"></div>
            </th>
          </tr>
        </thead>
        <tbody>{TableSkeletonRows}</tbody>
      </table>
    </div>
  );
};

export default TableSkeleton;

function TableSkeletonRow({ favorites }: { favorites: boolean }) {
  return (
    <tr>
      {favorites && (
        <td>
          <div className="flex items-center h-10 lg:h-[72px]"></div>
        </td>
      )}

      <td>
        <div className="h-10 lg:h-[72px]  flex items-center "></div>
      </td>
      <td>
        <div className="h-10 lg:h-[72px] flex items-center "></div>
      </td>
      <td>
        <div className="h-10 lg:h-[72px] flex items-center "></div>
      </td>
      <td>
        <div className="h-10 lg:h-[72px] flex items-center "></div>
      </td>
      <td>
        <div className="h-10 lg:h-[72px] flex items-center "></div>
      </td>
      <td>
        <div className="h-10 lg:h-[72px] flex items-center "></div>
      </td>
      <td>
        <div className="h-10 lg:h-[72px] flex items-center "></div>
      </td>
      <td>
        <div className="h-10 lg:h-[72px] flex items-center "></div>
      </td>
      <td>
        <div className="h-10 lg:h-[72px] flex items-center "></div>
      </td>
    </tr>
  );
}
