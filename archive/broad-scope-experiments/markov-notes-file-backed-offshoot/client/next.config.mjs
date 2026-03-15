/** @type {import('next').NextConfig} */
const nextConfig = {
    async rewrites() {
      return [
        {
          source: "/notes/:path*",
          destination: "http://localhost:5000/notes/:path*",
        },
      ]
    },
  }
  
  export default nextConfig;
  
