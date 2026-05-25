/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/prova-heroi', 
  assetPrefix: '/prova-heroi/', 
  images: {
    unoptimized: true, 
  },
};

module.exports = nextConfig;