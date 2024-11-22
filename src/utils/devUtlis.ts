export async function wait(milis: number = 1000): Promise<string> {
  return new Promise((res, rej) => {
    setTimeout(() => {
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

export async function promiseAll() {
  //errors inside Promise constructor must be rejected with (rej) otherwise it is a unhandled rejection
  //process.on('uncaughtException') or window.onerror
  const p1 = throwError();
  const p2 = new Promise((res, rej) =>
    setTimeout(() => res("p2 resolved"), 100)
  );

  try {
    const data = await Promise.all([p1, p2]);
    return data;
  } catch (err) {
    console.log(err);
  }
}

async function throwError(delayMilis = 2000) {
  await wait(delayMilis);
  throw new Error("Testing error boundaries");
}
