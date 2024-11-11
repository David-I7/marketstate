import React from "react";

type CompOneProps = {
  data: { marketCap: number; volume: number };
};

const CompTwo = ({ data }: CompOneProps) => {
  return <div>CompTwo {data.volume}</div>;
};

export default CompTwo;
