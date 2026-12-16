/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Static export so the site can be served by GitHub Pages
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default config;
