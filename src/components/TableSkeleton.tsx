import { ReactNode } from "react";

const TableSkeleton = ({ perPage }: { perPage: number }) => {
  let TableSkeletonRows: ReactNode[] = [];

  for (let i = 0; i < perPage; i++) {
    TableSkeletonRows.push(<TableSkeletonRow key={`skeleton_row_${i}`} />);
  }

  return (
    <div className="overflow-x-auto">
      <table className={`skeleton-table`}>
        <colgroup>
          <col className="min-w-60 min-h-10" />
          <col className="min-w-60 min-h-10" />
          <col className="min-w-60 min-h-10" />
          <col className="min-w-60 min-h-10" />
          <col className="min-w-60 min-h-10" />
          <col className="min-w-60 min-h-10" />
          <col className="min-w-60 min-h-10" />
          <col className="min-w-60 min-h-10" />
          <col className="min-w-60 min-h-10" />
          <col className="min-w-60 min-h-10" />
          <col className="min-w-60 min-h-10" />
        </colgroup>
        <thead>
          <tr className="">
            <th>
              <div className="h-8 rounded-tl rounded-bl bg-surface-container-low"></div>
            </th>
            <th>
              <div className="h-8  bg-surface-container-low"></div>
            </th>
            <th>
              <div className="h-8 bg-surface-container-low"></div>
            </th>
            <th>
              <div className="h-8 bg-surface-container-low"></div>
            </th>
            <th>
              <div className="h-8 bg-surface-container-low"></div>
            </th>
            <th>
              <div className="h-8 bg-surface-container-low"></div>
            </th>
            <th>
              <div className="h-8 bg-surface-container-low"></div>
            </th>
            <th>
              <div className="h-8 bg-surface-container-low"></div>
            </th>
            <th>
              <div className="h-8 bg-surface-container-low"></div>
            </th>
            <th>
              <div className="h-8 rounded-tr rounded-br bg-surface-container-low"></div>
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
        <div className="h-10 rounded-tl rounded-bl lg:h-[72px] bg-surface-container-low"></div>
      </td>
      <td>
        <div className="h-10 lg:h-[72px] bg-surface-container-low"></div>
      </td>
      <td>
        <div className="h-10 lg:h-[72px] bg-surface-container-low"></div>
      </td>
      <td>
        <div className="h-10 lg:h-[72px] bg-surface-container-low"></div>
      </td>
      <td>
        <div className="h-10 lg:h-[72px] bg-surface-container-low"></div>
      </td>
      <td>
        <div className="h-10 lg:h-[72px] bg-surface-container-low"></div>
      </td>
      <td>
        <div className="h-10 lg:h-[72px] bg-surface-container-low"></div>
      </td>
      <td>
        <div className="h-10 lg:h-[72px] bg-surface-container-low"></div>
      </td>
      <td>
        <div className="h-10 lg:h-[72px] bg-surface-container-low"></div>
      </td>
      <td>
        <div className="h-10 rounded-tr rounded-br lg:h-[72px] bg-surface-container-low"></div>
      </td>
    </tr>
  );
}
