import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      {
        source: "/team",
        destination: "/about#about-founders-heading",
        permanent: false,
      },
      {
        source:
          "/:page(index|contact|consultation|about|work|services|privacy).html",
        destination: "/:page",
        permanent: false,
      },
      { source: "/index", destination: "/", permanent: false },
      {
        source: "/design/prototypes/index.html",
        destination: "/",
        permanent: false,
      },
    ];
  },
};
export default nextConfig;
