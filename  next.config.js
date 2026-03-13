const nextConfig: NextConfig = {
    /* config options here */
    // reactStrictMode: false,
    images: {
    remotePatterns: [
    {
    protocol: "https",
    hostname: "**.unsplash.com",
    pathname: "/**",
    },
    {
    protocol: "https",
    hostname: "fakestoreapi.com",
    pathname: "/**",
    },
    ],
    },
    };
    
    export default nextConfig;
