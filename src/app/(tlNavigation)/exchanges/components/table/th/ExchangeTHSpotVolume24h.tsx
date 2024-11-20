import SortArrow from "@/components/SortArrow";
import { DynamicTHProps } from "@/data/table/exchangeTable";

const ExchangeTHSpotVolume24h = ({ handleSort, sortOrder }: DynamicTHProps) => {
  return (
    <th
      onClick={() => handleSort("spot_volume_usd")}
      className="cursor-pointer text-end"
    >
      <div className="flex items-center gap-1 justify-end">
        <span className="sort-arrow">
          <SortArrow
            order={
              sortOrder.field === "spot_volume_usd" ? sortOrder.order : "desc"
            }
            visible={sortOrder.field === "spot_volume_usd" ? true : false}
          />
        </span>
        {"Spot Volume(24h)"}
      </div>
    </th>
  );
};

export default ExchangeTHSpotVolume24h;
