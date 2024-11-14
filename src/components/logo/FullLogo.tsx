import Logo from "./Logo";

type FullLogoProps = {
  responsive?: boolean;
  nameColor?: string;
};

const FullLogo = ({ responsive = false, nameColor }: FullLogoProps) => {
  const responsiveStyles = responsive
    ? "[@media_(max-width:_380px)]:hidden"
    : "";
  const nameColorStyles = nameColor ? nameColor : "text-on-surface-heading";
  return (
    <>
      <div
        className={`${responsiveStyles} ${nameColorStyles} flex items-center gap-2 font-semibold font-display font-body-l h-10`}
      >
        <Logo />
        MarketState
      </div>
    </>
  );
};

export default FullLogo;
