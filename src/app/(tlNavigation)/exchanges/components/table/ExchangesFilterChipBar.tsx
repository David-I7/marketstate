import CustomizeFilterChip from "./filterChips/CustomizeFilterChip";
import FiatsFilterChip from "./filterChips/FiatsFilterChip";

const ExchangesFilterChipBar = () => {
  return (
    <section className="flex items-center mb-3 gap-2 px-3 lg:px-6">
      <CustomizeFilterChip />
      <FiatsFilterChip />
    </section>
  );
};

export default ExchangesFilterChipBar;
