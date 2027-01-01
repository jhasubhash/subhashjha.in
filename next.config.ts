import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  async redirects() {
    return [
      { source: "/projects", destination: "/apps", permanent: true },
      // The post list used to live on the home page.
      { source: "/", has: [{ type: "query", key: "tag" }], destination: "/blog", permanent: true },
      { source: "/", has: [{ type: "query", key: "page" }], destination: "/blog", permanent: true },
      {
        source: "/apps/:appName",
        destination: "/apps/:appName/index.html",
        permanent: false,
      },
      {
        source: "/apps/:appName/",
        destination: "/apps/:appName/index.html",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
