'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

export function ModeToggle() {
	const { setTheme, theme } = useTheme();

	return (
		<div
			onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
			className='flex items-center hover:text-primary transition-colors duration-300 ease-in-out gap-2 cursor-pointer'
		>
			{theme === 'light' ? (
				<Moon className='h-5 w-5' />
			) : (
				<Sun className='h-5 w-5' />
			)}
			Mode
		</div>
	);
}
