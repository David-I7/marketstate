type LogoProps = {
  responsive?: boolean;
};

const Logo = ({ responsive = false }: LogoProps) => {
  const responsiveStyles = responsive
    ? "[@media_(min-width:_380px)]:hidden"
    : "";
  return (
    <div
      className={`${responsiveStyles} font-body-m min-h-8 min-w-8 w-8 h-8 rounded-full text-on-primary bg-primary grid place-content-center font-semibold font-display`}
    >
      MS
    </div>
  );
};

export default Logo;
