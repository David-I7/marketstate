import FilterChip from "@/components/FilterChip";
import ChevronDown from "@/components/icons/ChevronDown";
import { MdOutlineDashboardCustomize } from "react-icons/md";

const FilterChipBar = () => {
  return (
    <section className="flex gap-2 overflow-y-auto mb-3">
      <FilterChip
        leadingIcon={<MdOutlineDashboardCustomize size={18} />}
        label={"Customize"}
        trailingIcon={<ChevronDown />}
      />
      <FilterChip label="Layer 1" />
      <FilterChip label="Layer 2" />
      <FilterChip label="Memes" />
      <FilterChip label="Smart Contracts" />
      <FilterChip label="Proof of Stake(PoS)" />
      <FilterChip label="Proof of Work(PoW)" />
    </section>
  );
};

export default FilterChipBar;
