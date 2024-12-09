// import { Suspense } from "react";
// import NFTCardData from "./components/cards/NFTCardData";
// import TrendingNfts from "./components/TrendingNfts";
// import NftCardsSkeleton from "./components/cards/NftCardsSkeleton";
// import TrendingNftsSkeleton from "@/components/skeleton/TrendingNftsSkeleton";

// export default async function NFTs() {
//   return (
//     <>
//       <section className="main-max">
//         <h1 className="mb-6">Top NFTS</h1>
//         <Suspense fallback={<NftCardsSkeleton />}>
//           <NFTCardData />
//         </Suspense>
//       </section>
//       <section className="main-max">
//         <h2 className="mt-12 mb-6">Top Trending NFTs</h2>
//         <Suspense fallback={<TrendingNftsSkeleton />}>
//           <TrendingNfts />
//         </Suspense>
//       </section>
//     </>
//   );
// }
