import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // Hide the floating "N" dev-tools button in `npm run dev`. (It never appears in the
  // live site anyway.) Compile and runtime errors are still shown as overlays.
  devIndicators: false,
};

export default nextConfig;
