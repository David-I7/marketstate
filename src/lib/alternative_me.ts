import API_ENDPOINTS from "@/data/apiEndPoints";
import getOrSetCache from "@/services/redisDataAccess";
import type { NetworkReqReturnType } from "@/interfaces/networkReq";

const ALTERNATIVE_ME_CACHE_KEY = "ALTERNATIVE_ME";

type FearAndGreedData = {
  value: number;
  value_classification: string;
  timestamp: number;
  time_until_update: number;
};

const getFearAndGreed = async (): Promise<
  NetworkReqReturnType<FearAndGreedData>
> => {
  let data;
  let error;

  await fetch(API_ENDPOINTS.fearAndGreed)
    .then((res) => {
      if (res.status >= 400)
        throw new Error(
          `FetchError: Code ${res.status}, StatusText ${res.statusText}`
        );
      else {
        return res.json();
      }
    })
    .then((jsonData) => (data = jsonData.data[0] as FearAndGreedData))
    .catch((fetchErr) => (error = fetchErr as Error));

  return { data, error };
};

export default getOrSetCache(ALTERNATIVE_ME_CACHE_KEY, getFearAndGreed);
