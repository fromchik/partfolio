const nextConfig = {
  reactStrictMode: false,
  images: { unoptimized: true },
  async redirects() {
    return [
      {
        source: '/',
        destination: '/ru',
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
