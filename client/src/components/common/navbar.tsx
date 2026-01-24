import Link from 'next/link';
import { ModeToggle } from './mode-toggle';
import { BadgeQuestionMark, Database, Microscope } from 'lucide-react';

export default function Navbar() {
	const links = [
		{
			label: 'Data',
			href: '/',
			icon: <Database className='h-4 w-4 shrink-0' />,
		},
		{
			label: 'Test',
			href: '/test',
			icon: <Microscope className='h-4 w-4 shrink-0' />,
		},
		{
			label: 'Docs',
			href: '/docs',
			icon: <BadgeQuestionMark className='h-4 w-4 shrink-0' />,
		},
	];

	return (
		<nav className='p-4 max-w-6xl mx-auto bg-linear-to-b from-background to-transparent flex fixed justify-between inset-x-0'>
			<h1 className='text-lg'>SandScape</h1>
			<div className='space-x-6 flex'>
				{links.map((link, idx) => (
					<Link
						href={link.href}
						className='flex items-center gap-2 cursor-pointer hover:text-primary transition-colors duration-300 ease-in-out'
						key={idx}
					>
						{link.icon}
						{link.label}
					</Link>
				))}
				<ModeToggle />
			</div>
		</nav>
	);
}
