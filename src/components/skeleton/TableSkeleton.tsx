import { ReactNode } from "react";

const TableSkeleton = ({ perPage }: { perPage: number }) => {
  const TableSkeletonRows: ReactNode[] = [];

  for (let i = 0; i < perPage; i++) {
    TableSkeletonRows.push(<TableSkeletonRow key={`skeleton_row_${i}`} />);
  }

  return (
    <div className="overflow-x-auto max-w-full mx-3 lg:mx-6">
      <table className={`skeleton-table`}>
        <colgroup>
          <col className="min-w-10 min-h-10" />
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
            <th>
              <div className="h-8  flex items-center"></div>
            </th>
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

function TableSkeletonRow() {
  return (
    <tr>
      <td>
        <div className="flex items-center h-10 lg:h-[72px]"></div>
      </td>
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
