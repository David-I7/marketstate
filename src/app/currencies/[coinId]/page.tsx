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
        <p className="mt-8 font-body-xs  text-on-surface-body-varient-lowest main-max">
          *Disclaimer: The coin&apos;s information may be out of sync from the
          info on the home page due to rate limiting.
        </p>
      </main>
    </div>
  );
}
