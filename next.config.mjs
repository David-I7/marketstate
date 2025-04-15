/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  logging: {
    fetches: { fullUrl: true },
  },
  experimental: {
    staleTimes: {
      dynamic: 60 * 60, // 60 mins
    },
  },
};

export default nextConfig;
