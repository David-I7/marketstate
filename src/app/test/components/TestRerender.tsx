"use client";
import React, { useState } from "react";
import TestComponentChild from "./TestComponentChild";

const data = [
  { id: "1", name: "Dave" },
  { id: "2", name: "Kyle" },
  { id: "3", name: "Fred" },
  { id: "4", name: "Jared" },
];

const TestRerender = () => {
  const [d, setD] = useState(data);
  const [o, setO] = useState({ field: "id", order: "asc" });

  console.log("re-render");
  console.log(d);

  const handleClick = (data: typeof d, field: keyof (typeof d)[0]) => {
    if (o.field === field) {
      if (o.order === "asc") {
        setD([...shellSort(data, field, "desc")]);
        setO({ field: field, order: "desc" });
      } else {
        setD([...shellSort(data, field, "asc")]);
        setO({ field: field, order: "asc" });
      }
    } else if (o.field !== field) {
      setD([...shellSort(data, field, "desc")]);
      setO({ field: field, order: "desc" });
    }
  };

  return (
    <section>
      <ul>
        {d.map((user) => (
          <TestComponentChild user={user} key={user.id} />
        ))}
      </ul>
      <button onClick={() => handleClick(d, "id")}>Sort by id</button>
      <button onClick={() => handleClick(d, "name")}>Sort by name</button>
      <button onClick={() => setD(d.filter((user) => user.id !== "1"))}>
        Del user 1
      </button>
    </section>
  );
};

export default TestRerender;

const shellSort = <T,>(dataSet: T[], field: keyof T, order: "asc" | "desc") => {
  let gap = Math.floor(dataSet.length / 2);

  while (gap > 0) {
    let itr;
    for (let i = gap; i < dataSet.length; i++) {
      itr = i;
      if (order === "asc") {
        while (itr >= gap && dataSet[itr][field] < dataSet[itr - gap][field]) {
          const temp = dataSet[itr];
          dataSet[itr] = dataSet[itr - gap];
          dataSet[itr - gap] = temp;
          itr -= gap;
        }
      } else if (order === "desc") {
        while (itr >= gap && dataSet[itr][field] > dataSet[itr - gap][field]) {
          const temp = dataSet[itr];
          dataSet[itr] = dataSet[itr - gap];
          dataSet[itr - gap] = temp;
          itr -= gap;
        }
      }
    }
    gap = Math.floor(gap / 2);
  }

  return dataSet;
};
