import fearAndGreedData from "@/lib/alternative_me";

const FearAndGreed = async () => {
  const { data, error } = await fearAndGreedData;
  console.log(data);

  return <div>FearAndGreed</div>;
};

export default FearAndGreed;
