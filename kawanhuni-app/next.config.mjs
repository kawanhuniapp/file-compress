/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: { remotePatterns: [{ protocol: "https", hostname: "z-cdn.chatglm.cn" }] },
};
export default nextConfig;
