/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    unoptimized: true,
  },
  outputFileTracingIncludes: {
    "/**": ["./materials/**/*"],
  },
};

export default nextConfig;
