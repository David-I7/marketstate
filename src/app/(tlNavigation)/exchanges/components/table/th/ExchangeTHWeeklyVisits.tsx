import SortArrow from "@/components/SortArrow";
import { DynamicTHProps } from "@/data/table/exchangeTable";

const ExchangeTHWeeklyVisits = ({ handleSort, sortOrder }: DynamicTHProps) => {
  return (
    <th
      onClick={() => handleSort("weekly_visits")}
      className="cursor-pointer text-end"
    >
      <div className="flex items-center gap-1 justify-end">
        <span className="sort-arrow">
          <SortArrow
            order={
              sortOrder.field === "weekly_visits" ? sortOrder.order : "desc"
            }
            visible={sortOrder.field === "weekly_visits" ? true : false}
          />
        </span>
        Weekly Visits
      </div>
    </th>
  );
};

export default ExchangeTHWeeklyVisits;
