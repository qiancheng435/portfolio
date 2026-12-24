import type { NextConfig } from "next";

const pages = process.env.GITHUB_PAGES === "true";
const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  ...(pages && {
    output: "export",
    basePath: "/portfolio",
    trailingSlash: true,
    images: { unoptimized: true },
  }),
  env: { NEXT_PUBLIC_BASE_PATH: pages ? "/portfolio" : "" },
};
export default config;
