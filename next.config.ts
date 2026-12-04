import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ["192.168.254.172:3000", "192.168.254.172"],
  images: {
    dangerouslyAllowLocalIP:process.env.NODE_ENV==="development",
    remotePatterns: [
      {
        hostname: "lh3.googleusercontent.com",
      },
      //to accept the images from my local host
      {
        protocol:"http",
        hostname:"localhost",
        port:"9006",
        pathname:"/assets/**",
      },
    ],
  },
};

export default nextConfig;
