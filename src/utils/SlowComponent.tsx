import { heavyComputation } from "./devUtlis";

export default function SlowComponent() {
  const list = heavyComputation();
  return <>Slow Component</>;
}
