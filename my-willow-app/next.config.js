
/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  experimental: {
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https' ,
        hostname: 'image.tmdb.org',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'ui-avatars.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'upload.wikimedia.org',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'seekvectorlogo.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'streamed.pk',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'media.formula1.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.ibb.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'api.ppv.to',
        port: '',
        pathname: '/**',
      },
    ],
  },
  env: {
    TMDB_API_READ_ACCESS_TOKEN: 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxMzExNDczYTM0NzE4MWM5YzQxODA0NmM3YjZlYTdkMiIsIm5iZiI6MTc2MTI2MTQzOS4xMTY5OTk5LCJzdWIiOiI2OGZhYjc3ZjBlMGI2ZTRkOGJkZDk3YjgiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.ybt_NCdkn2OW6Lmsu6HFXv9gq_uPho1-AMwO0Uyo1dY',
    NEXT_PUBLIC_TMDB_API_KEY: '1311473a347181c9c418046c7b6ea7d2',
  },
};

export default nextConfig;

    