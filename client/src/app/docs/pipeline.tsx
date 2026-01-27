'use client';

import { Zap } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

const steps = [
	'Upload Image',
	'Preprocessing',
	'Segmentation',
	'Scale Calibration',
	'Analysis',
	'Results',
];

export default function PipelineDocs() {
	const [active, setActive] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setActive((prev) => (prev + 1) % steps.length);
		}, 2000);
		return () => clearInterval(interval);
	}, []);

	return (
		<section id='pipeline' className='space-y-8'>
			<div className='mb-8'>
				<Link
					href='#overview'
					className='text-2xl font-medium mb-4 group'
				>
					<span className='group-hover:text-foreground text-muted-foreground transition-colors duration-300 ease-in-out'>
						#{' '}
					</span>
					Processing Pipeline
				</Link>
			</div>

			<div className='py-6'>
				<div className='flex items-center gap-3 mb-4'>
					<Zap className='w-6 h-6 text-primary' strokeWidth={1}/>
					<h2 className='text-xl font-semibold text-card-foreground'>
						Processing Pipeline
					</h2>
				</div>
				<div className='space-y-4'>
					<p className='text-card-foreground text-lg'>
						Our automated pipeline transforms your image into
						comprehensive sediment data:
					</p>
					<div className='bg-muted/25 mt-8 border border-dashed border-foreground p-8'>
						<div className='flex flex-col items-center text-sm'>
							{steps.map((step, index) => (
								<motion.div
									key={step}
									className='flex flex-col items-center'
									initial={{ opacity: 0, y: 10 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: index * 0.1 }}
								>
									<motion.div
										className='w-0.5 h-4'
										animate={{
											backgroundColor:
												index <= active
													? 'var(--primary)'
													: 'var(--accent)',
											height:
												index === 0 ? '0px' : '16px',
										}}
										transition={{
											duration: 0.5,
											ease: 'easeInOut',
										}}
									/>
									<motion.span
										className={`px-5 py-2 transition-all duration-300 ${
											index === active
												? 'border border-dashed border-primary bg-primary/10 text-primary font-medium'
												: 'border border-dashed border-accent'
										}`}
										animate={{
											color:
												index > active
													? 'var(--foreground)'
													: 'var(--primary)',
										}}
										transition={{
											duration: 0,
										}}
									>
										{step}
									</motion.span>
									<motion.div
										className='w-0.5 h-4 rounded-full'
										animate={{
											backgroundColor:
												index < active
													? 'var(--primary)'
													: 'var(--accent)',
											height:
												index === steps.length - 1
													? '0px'
													: '16px',
										}}
										transition={{
											duration: 0.5,
											ease: 'easeInOut',
										}}
									/>
								</motion.div>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
