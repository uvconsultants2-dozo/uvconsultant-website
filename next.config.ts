import type { NextConfig } from "next";

/** Every page is built to plain files in /out. Cloudflare serves them, and worker/index.ts handles the form. */
const nextConfig: NextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    // These widths are the ones made by scripts/images.mjs. Keep the two in step.
    deviceSizes: [640, 1080, 1600, 2048],
    imageSizes: [320],
  },
};

export default nextConfig;
