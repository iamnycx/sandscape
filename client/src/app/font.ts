import localFont from 'next/font/local';

export const AzeretMono = localFont({
	src: [
		{
			path: '../../public/fonts/AzeretMono-Variable.woff2',
			style: 'normal',
		},
	],
	variable: '--font-azeretmono',
});
