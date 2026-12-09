import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Ícones do clima e bandeiras vêm de serviços externos
    remotePatterns: [
      { protocol: "https", hostname: "openweathermap.org", pathname: "/img/wn/**" },
      { protocol: "https", hostname: "flagsapi.com" },
    ],
  },
};

export default nextConfig;
