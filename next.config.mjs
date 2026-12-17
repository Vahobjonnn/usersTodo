const nextConfig = {
  devIndicators: false,
  async rewrites() {
    const api = process.env.API_URL ?? "http://127.0.0.1:3000";
    return [{ source: "/api/:path*", destination: `${api}/api/:path*` }];
  },
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
