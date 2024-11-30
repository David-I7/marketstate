import TestChart from "@/test/components/TestFeatures";
import CoinData from "./components/CoinData";

export default async function CoinPage({
  params,
}: {
  params: Promise<{ coinId: string }>;
}) {
  return (
    <div className="md:ml-20">
      <main className="mt-[88px] mx-auto max-w-[1280px]">
        <CoinData coinId={(await params).coinId} />
      </main>
      {/* <TestChart /> */}
    </div>
  );
}
