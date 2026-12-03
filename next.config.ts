import type { NextConfig } from "next";
const config: NextConfig = {
  output: process.env.EXPORT_STATIC === "1" ? "export" : undefined,
  trailingSlash: true,
};
export default config;
