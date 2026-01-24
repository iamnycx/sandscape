import './globals.css';
import type { Metadata } from 'next';
import { ThemeProvider } from '@/components/common/theme-provider';
import { AzeretMono } from './font';
import { Toaster } from '@/components/ui/sonner';
import Navbar from '@/components/common/navbar';
import Container from '@/components/common/container';

export const metadata: Metadata = {
	title: 'SandScape',
	description: 'Sand Grain Analysis System',
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en' suppressHydrationWarning>
			<body className={`antialiased ${AzeretMono.className}`}>
				<ThemeProvider
					attribute='class'
					defaultTheme='dark'
					disableTransitionOnChange
				>
					<Container>
						<Navbar />
						{children}
					</Container>
					<Toaster />
				</ThemeProvider>
			</body>
		</html>
	);
}
