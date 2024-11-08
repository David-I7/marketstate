import BottomSheet from "./BottomSheet";
import RadioButton from "./RadioButton";
import FilledButton from "./FilledButton";
import Scrim from "./Scrim";
import { useState } from "react";
import { useContext } from "react";
import { HomeContext } from "@/context/HomeContext";

type PerPageBottomSheetProps = {
  onClickClose: () => void;
  size: number;
  handleConfirmedSelection: (per_page: number, category: string) => void;
};

const PerPageBottomSheet = ({
  onClickClose,
  size,
  handleConfirmedSelection,
}: PerPageBottomSheetProps) => {
  const initialCheckedIndex = size === 640 ? 1 : size === 768 ? 2 : 3;
  const [checkedIndex, setCheckedIndex] = useState<number>(initialCheckedIndex);
  const { category } = useContext(HomeContext);

  const handleIndexChange = (index: number) => {
    if (index === checkedIndex) return;
    setCheckedIndex(index);
  };

  return (
    <>
      <BottomSheet onClickClose={onClickClose} heading="Per page">
        <section className="h-full relative">
          <div className="pt-2">
            <div className="flex gap-2 font-body-m text-on-surface-body items-center h-12 px-3">
              <RadioButton
                value="25"
                checkedIndex={checkedIndex === 1}
                index={1}
                onClick={handleIndexChange}
              />
              25
            </div>

            <div className="flex gap-2 font-body-m text-on-surface-body items-center h-12 px-3">
              <RadioButton
                value="50"
                checkedIndex={checkedIndex === 2}
                index={2}
                onClick={handleIndexChange}
              />
              50
            </div>
            <div className="flex gap-1 font-body-m text-on-surface-body items-center h-12 px-3">
              <RadioButton
                value="100"
                checkedIndex={checkedIndex === 3}
                index={3}
                onClick={handleIndexChange}
              />
              100
            </div>
          </div>
          <div className="w-full absolute-horizontal-center bottom-3 px-3">
            <FilledButton
              handleClick={() => {
                handleConfirmedSelection(
                  checkedIndex === 1 ? 25 : checkedIndex === 2 ? 50 : 100,
                  category
                );
                onClickClose();
              }}
              customStyles="w-full justify-center"
              label="Confirm Selection"
            />
          </div>
        </section>
      </BottomSheet>
      <Scrim onClickClose={onClickClose} />
    </>
  );
};

export default PerPageBottomSheet;
