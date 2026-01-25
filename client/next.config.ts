import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
	reactCompiler: true,
	output: 'standalone',
	devIndicators: false,
	images: {
		remotePatterns: [
			{
				protocol: 'http',
				hostname: '127.0.0.1',
				port: '8080',
				pathname: '/**',
			},
			{
				protocol: 'https',
				hostname: 'res.cloudinary.com',
				port: '',
				pathname: '/**',
			},
			{
				protocol: 'http',
				hostname: 'localhost',
				port: '8080',
				pathname: '/**',
			},
		],
	},
};

export default nextConfig;
