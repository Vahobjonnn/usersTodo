const nextConfig = {
  devIndicators: false,
  async rewrites() {
    const api = process.env.API_URL ?? "http://localhost:3000";
    return [{ source: "/api/users", destination: `${api}/api/users` }];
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
