import API_ENDPOINTS from "@/data/api";
import { DEFAULT_REVALIDATION } from "@/data/api";
import type { NetworkReqReturnType } from "@/interfaces/networkReq";
import errorFactory from "@/utils/errorFactory";

export type FearAndGreedData = {
  value: number;
  value_classification: string;
  timestamp: number;
  time_until_update: number;
};

export type NetworkReqFearAndGreedData = NetworkReqReturnType<FearAndGreedData>;

const getFearAndGreed = async (): Promise<
  NetworkReqReturnType<FearAndGreedData>
> => {
  let data: FearAndGreedData | undefined;
  let error: Error | undefined;

  await fetch(API_ENDPOINTS.fearAndGreed, {
    next: { revalidate: DEFAULT_REVALIDATION },
  })
    .then((res) => {
      console.log("running function getFearAndGreed");
      if (res.status >= 400)
        throw errorFactory.createFetchError(res.status, res.statusText);
      else {
        return res.json();
      }
    })
    .then((jsonData) => (data = jsonData.data[0] as FearAndGreedData))
    .catch((fetchErr) => (error = fetchErr as Error));

  return { data, error };
};

//prod mode
export default getFearAndGreed;
