import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/journey.html", destination: "/journey", permanent: true },
      { source: "/inventory.html", destination: "/inventory", permanent: true },
      { source: "/websites.html", destination: "/websites", permanent: true },
      { source: "/crm.html", destination: "/crm", permanent: true },
      { source: "/deals.html", destination: "/deals", permanent: true },
      { source: "/marketing.html", destination: "/marketing", permanent: true },
      { source: "/operations.html", destination: "/operations", permanent: true },
      { source: "/reviews.html", destination: "/reviews", permanent: true },
      { source: "/mobile-app.html", destination: "/mobile-app", permanent: true },
    ];
  },
};

export default nextConfig;
