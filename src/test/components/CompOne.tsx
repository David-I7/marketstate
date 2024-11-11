import React from "react";

type CompOneProps = {
  data: { marketCap: number; volume: number };
};

const CompOne = ({ data }: CompOneProps) => {
  return <div>CompOne {data.marketCap}</div>;
};

export default CompOne;
