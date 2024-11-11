"use client";
import React, { ReactElement, ReactNode, useState } from "react";
import CompOne from "./CompOne";
import CompTwo from "./CompTwo";

const data: {
  marketCap: number;
  volume: number;
}[] = [
  { marketCap: 100, volume: 100 },
  { marketCap: 200, volume: 200 },
];
const orderLookup = new Map<
  number,
  (data: { marketCap: number; volume: number }) => ReactElement
>();
orderLookup.set(1, (data: { marketCap: number; volume: number }) => (
  <CompOne data={data} />
));
orderLookup.set(2, (data: { marketCap: number; volume: number }) => (
  <CompTwo data={data} />
));

const TestFeatures = () => {
  const [order, setOrder] = useState<number[]>([1, 2]);
  console.log(order);
  return (
    <>
      <div>
        {data.map((coin) => {
          let row: ReactElement[] = [];

          order.map((column) => {
            const Fn = orderLookup.get(column)!;
            row.push(<Fn marketCap={coin.marketCap} volume={coin.volume} />);
          });
          console.log(row);
          return row;
        })}
      </div>
      <button onClick={() => setOrder([...order.reverse()])}>
        Reverse order
      </button>
    </>
  );
};

export default TestFeatures;
