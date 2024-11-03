import BottomSheet from "./BottomSheet";
import RadioButton from "./RadioButton";
import FilledButton from "./FilledButton";

const PerPageBottomSheet = () => {
  return (
    <BottomSheet heading="Per page">
      <div className="">
        <div className="flex items-center gap-2 h-14">
          <RadioButton value="25" checked={false} name="Show items" />
          25
        </div>
        <div className="flex items-center gap-2 h-14">
          <RadioButton value="50" checked={false} name="Show items" />
          50
        </div>
        <div className="flex items-center gap-2 h-14">
          <RadioButton value="100" checked={false} name="Show items" />
          100
        </div>
      </div>

      <FilledButton label="Confirm Selection" type="submit" />
    </BottomSheet>
  );
};

export default PerPageBottomSheet;
