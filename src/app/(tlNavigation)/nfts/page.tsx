import { Suspense } from "react";
import NFTCardData from "./components/cards/NFTCardData";

export default async function NFTs() {
  return (
    <>
      <h1 className="px-3 lg:px-6 mb-6">Top 7 NFTS</h1>
      <Suspense fallback={<></>}>
        <NFTCardData />
      </Suspense>
    </>
  );
}
