import type { NextConfig } from "next";
const config: NextConfig = {
  output: process.env.EXPORT_STATIC === "1" ? "export" : undefined,
  trailingSlash: true,
  env: {
    // Placeholder stories may run on the review branch, never on production.
    NEXT_PUBLIC_PIE_LAB_INFRASTRUCTURE_PREVIEW: String(
      process.env.VERCEL_ENV !== "production" &&
        (process.env.VERCEL_ENV === "preview" ||
          process.env.NODE_ENV === "development" ||
          process.env.PIE_LAB_PREVIEW === "1"),
    ),
  },
};
export default config;
