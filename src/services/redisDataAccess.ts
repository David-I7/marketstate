import redisClient from "./redisClient";
import type { NetworkReqReturnType } from "@/interfaces/networkReq";

export const DEFAULT_CACHE_EXPIRATION = 60 * 60 * 24 * 7 * 4; //28 days;

const getOrSetCache = async <T>(
  key: string,
  freshDataCb: () => Promise<NetworkReqReturnType<T>>,
  cacheExpiration: number = DEFAULT_CACHE_EXPIRATION
): Promise<NetworkReqReturnType<T>> => {
  try {
    const cacheHit = await redisClient.get(key);

    if (cacheHit) {
      console.log("Cache hit for", key);
      return { data: JSON.parse(cacheHit), error: undefined };
    } else {
      console.log("Cache miss for", key);
      const { data, error } = await freshDataCb();
      if (data) {
        // never expires
        if (cacheExpiration === -1) {
          redisClient.set(key, JSON.stringify(data));
          return { data, error };
        }
        redisClient.setEx(key, cacheExpiration, JSON.stringify(data));
        return { data, error };
      } else return { data, error };
    }
  } catch (err) {
    return { data: undefined, error: err as Error };
  }
};

export default getOrSetCache;
