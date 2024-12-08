function wait(milis = 1000) {
  return new Promise((res, rej) => {
    setTimeout(() => {
      res(`Waited for ${milis / 1000} seconds`);
    }, milis);

    setTimeout(() => rej(), milis * 5);
  });
}

const nftPromises = [];

const nftIds = [1, 2, 3, 4, 5, 6, 7, 8];

async function getNFT(id) {
  console.log(`got data for id: ${id}`);
  return `got data for id: ${id}`;
}

async function callNFTData() {
  for (let i = 0; i < nftIds.length; i++) {
    nftPromises.push(getNFT(i));
    // need to wait or else will get a 429 response (Probably prevents against DDOS)
    await wait(1000);
    console.log("waited for 1sec");
  }

  const res = await Promise.all(nftPromises);
  console.log(res);
}

callNFTData();
