/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    // Keep in step with WIDTHS in lib/image-loader.ts.
    imageSizes: [240],
    deviceSizes: [414],
  },
}

export default nextConfig
