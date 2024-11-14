import Scrim from "@/components/Scrim";
import { createPortal } from "react-dom";

const ScrimFallback = ({ style }: { style?: React.CSSProperties }) => {
  return createPortal(<Scrim style={style} />, document.body);
};

export default ScrimFallback;
