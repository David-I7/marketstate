export async function throwError() {
  throw new Error("Testing error boundaries");
}

export async function wait(milis: number = 1000): Promise<string> {
  return new Promise((res, rej) => {
    setTimeout(() => {
      console.log(`Waited for ${milis / 1000} seconds`);
      res(`Waited for ${milis / 1000} seconds`);
    }, milis);

    setTimeout(() => rej(), milis * 5);
  });
}

export function heavyComputation(loops: number = 100000) {
  const res = [];
  for (let i = 0; i < loops; i++) {
    res.push(i);
  }
  return res;
}
