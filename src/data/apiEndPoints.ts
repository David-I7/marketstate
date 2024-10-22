const API_ENDPOINTS = {
  globalMetadata: `${process.env.NEXT_PUBLIC_CMC_API_URL}/v1/global-metrics/quotes/latest`,
  fearAndGreed: `${process.env.NEXT_PUBLIC_ALTERNATIVE_ME_API_URL}`,
};

export default API_ENDPOINTS;
