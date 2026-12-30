const nextConfig = {
  reactStrictMode: true,

  // Static HTML export — this landing page has no server-side dynamics, so
  // the build output in ./out can be hosted anywhere as plain files
  // (Cloudflare Pages: build command "npm run build", output directory "out").
  output: "export",
};

export default nextConfig;
