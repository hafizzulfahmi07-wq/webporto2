/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // hasil build statis di folder ./out
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
