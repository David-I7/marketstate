/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  logging: {
    fetches: { fullUrl: true },
  },
  devIndicators: {
    appIsrStatus: true, // defaults to true
    buildActivity: true, // defaults to true
    buildActivityPosition: "bottom-right",
  },
  experimental: {
    staleTimes: {
      dynamic: 60 * 60, // 60 mins
    },
  },
};

export default nextConfig;
