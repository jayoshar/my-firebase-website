import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'picsum.photos' },
      { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
    ],
  },
  experimental: {
    allowedDevOrigins: [
      '6000-firebase-studio-1773023590127.cluster-cbeiita7rbe7iuwhvjs5zww2i4.cloudworkstations.dev',
      '9000-firebase-studio-1773023590127.cluster-cbeiita7rbe7iuwhvjs5zww2i4.cloudworkstations.dev'
    ]
  }
};

export default nextConfig;
