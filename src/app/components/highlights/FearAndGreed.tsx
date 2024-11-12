import { NetworkReqReturnType } from "@/interfaces/networkReq";
import { FearAndGreedData } from "@/lib/alternative_me";
import FearAndGreedInfoBS from "../bottomSheets/FearAndGreedInfoBS";
import SmallSizeWrapper from "@/components/SmallSizeWrapper";
import MediumSizeWrapper from "@/components/MediumSizeWrapper";
import TooltipContainer from "@/components/TooltipContainer";
import { MdInfoOutline } from "react-icons/md";
import FearAndGreedTooltip from "./FearAndGreedTooltip";

type Props = { res: Promise<NetworkReqReturnType<FearAndGreedData>> };

const FearAndGreed = async ({ res }: Props) => {
  const awaitedRes = await res;
  if (awaitedRes.error) throw awaitedRes.error;
  const data = awaitedRes.data as FearAndGreedData;

  const rotation = 1.8 * data.value - 180;
  const transform = {
    transform: `translate(-50%,50%) rotate(${rotation}deg) translate(78.5px)`,
  };

  return (
    <div className="flex flex-col min-h-full w-full">
      <div className="flex items-center gap-2">
        <p className="font-body-m font-medium text-on-surface-heading-varient">
          Fear and Greed index
        </p>
        <SmallSizeWrapper>
          <FearAndGreedInfoBS />
        </SmallSizeWrapper>
        <MediumSizeWrapper>
          <TooltipContainer
            tooltipId="fear_and_greed_tooltip"
            toolTip={<FearAndGreedTooltip id={"fear_and_greed_tooltip"} />}
          >
            <MdInfoOutline
              className="text-on-surface-body-varient-lowest"
              size={18}
            />
          </TooltipContainer>
        </MediumSizeWrapper>
      </div>
      <div className="flex-1 h-full flex items-center justify-center">
        <div className="relative inline-block">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="170"
            height="85"
            viewBox="0 0 170 85"
            fill="none"
          >
            <path
              d="M6.35571 85.8118C2.71882 85.8118 -0.255148 82.869 0.0173504 79.2543C0.931706 67.1254 4.37346 55.318 10.122 44.5889C11.8352 41.3914 15.9282 40.495 18.9989 42.4373C22.0697 44.3796 22.9507 48.424 21.2801 51.6438C16.8209 60.2383 14.0866 69.6187 13.2312 79.2568C12.9107 82.8675 9.9926 85.8118 6.35571 85.8118Z"
              fill="#E00033"
            />
            <path
              d="M22.5356 39.2595C19.5578 37.1784 18.818 33.0671 21.1232 30.2635C28.8585 20.856 38.478 13.158 49.3649 7.6629C52.6095 6.02523 56.4771 7.63346 57.8725 10.9809C59.2678 14.3284 57.6595 18.1439 54.437 19.8242C45.8353 24.3094 38.1931 30.4251 31.9408 37.8269C29.5985 40.5999 25.5133 41.3406 22.5356 39.2595Z"
              fill="#EB6837"
            />
            <path
              d="M63.0755 9.60264C62.0883 6.11387 64.1227 2.46222 67.6872 1.74245C79.6476 -0.672732 91.9836 -0.576186 103.905 2.02589C107.457 2.80137 109.434 6.48441 108.392 9.95729C107.35 13.4302 103.684 15.3731 100.121 14.6446C90.6112 12.6999 80.8107 12.6232 71.2716 14.4188C67.6979 15.0915 64.0627 13.0914 63.0755 9.60264Z"
              fill="#EECB53"
            />
            <path
              d="M113.067 11.0738C114.408 7.70457 118.25 6.03489 121.52 7.62062C132.494 12.9415 142.236 20.4851 150.121 29.7681C152.471 32.5346 151.797 36.6571 148.853 38.7855C145.909 40.9138 141.812 40.2382 139.426 37.503C133.056 30.2018 125.316 24.2087 116.644 19.8612C113.395 18.2325 111.725 14.4431 113.067 11.0738Z"
              fill="#8EF769"
            />
            <path
              d="M152.035 42.3639C155.147 40.4877 159.22 41.4714 160.864 44.7048C166.38 55.5542 169.567 67.4325 170.22 79.5781C170.415 83.1978 167.378 86.0763 163.742 85.9985C160.106 85.9208 157.252 82.9149 157.009 79.2981C156.361 69.644 153.83 60.2073 149.556 51.5194C147.955 48.2646 148.923 44.2401 152.035 42.3639Z"
              fill="#13BE49"
            />
          </svg>

          <p className="flex flex-col justify-center absolute text-on-surface-body-varient-lowest bottom-0 left-0 right-0 text-center font-body-s">
            <span className="text-on-surface-heading-varient font-bold text-center font-body-l">
              {data?.value}
            </span>
            {data?.value_classification}
          </p>
          <div
            style={transform}
            className={`inline-grid grid-cols-1 absolute grid-rows-1 place-content-center w-4 h-4 bg-surface-container-lowest p-[1.5px] rounded-full bottom-0 left-[50%]`}
          >
            <div className="bg-inverse-surface rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FearAndGreed;
