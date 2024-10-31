export function debounce<CallbackArgs>(
  callback: (...args: CallbackArgs[]) => void,
  milis: number = 500,
  ...callbackArgs: CallbackArgs[]
) {
  let timeoutId: NodeJS.Timeout;

  return () => {
    if (timeoutId) clearTimeout(timeoutId);

    timeoutId = setTimeout(() => {
      callback(...callbackArgs);
    }, milis);
  };
}

export function shellSort<T>(
  dataSet: T[],
  field: keyof T,
  order: "asc" | "desc"
) {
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
}
