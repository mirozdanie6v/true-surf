import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const staticExport = process.env.TRUE_SURF_STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(staticExport ? { output: "export" as const } : {}),
};

export default nextConfig;

if (!staticExport) initOpenNextCloudflareForDev();
