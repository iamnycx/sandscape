'use client';

import { useEffect, useState } from 'react';
import {
	Zap,
	BarChart3,
	Camera,
	ImageIcon,
	BookOpen,
	Settings,
	Upload,
	MapPin,
	X,
	Check,
	ArrowDown,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const navItems = [
	{ id: 'overview', label: 'Overview', icon: BookOpen },
	{ id: 'hardware', label: 'Hardware', icon: Camera },
	{ id: 'pipeline', label: 'Pipeline', icon: Zap },
	{ id: 'parameters', label: 'Parameters', icon: BarChart3 },
	{ id: 'guidelines', label: 'Guidelines', icon: ImageIcon },
];

export default function DocsPage() {
	const [activeSection, setActiveSection] = useState('overview');

	useEffect(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						setActiveSection(entry.target.id);
					}
				});
			},
			{ threshold: 0.5, rootMargin: '-50% 0px -50% 0px' }
		);

		navItems.forEach((item) => {
			const element = document.getElementById(item.id);
			if (element) observer.observe(element);
		});

		return () => observer.disconnect();
	}, []);

	const scrollToSection = (id: string) => {
		const element = document.getElementById(id);
		if (element) {
			element.scrollIntoView({ behavior: 'smooth' });
		}
	};

	return (
		<div className='h-screen flex'>
			<aside className='w-fit overflow-y-auto pt-20'>
				<div className='p-6'>
					<h1 className='flex text-md px-3 items-center mb-8'>
						Documentation
					</h1>
					<nav>
						{navItems.map((item) => (
							<button
								key={item.id}
								onClick={() => scrollToSection(item.id)}
								className={cn(
									'flex items-center gap-3 group px-3 py-2 text-md transition-colors duration-300 ease-in-out w-full text-left',
									activeSection === item.id
										? 'text-foreground'
										: 'text-muted-foreground'
								)}
							>
								<item.icon className='w-4 h-4 group-hover:text-foreground transition-colors duration-300 ease-in-out' />
								<span className='group-hover:translate-x-1 transition-transform duration-300 ease-in-out'>
									{item.label}
								</span>
							</button>
						))}
					</nav>
				</div>
			</aside>

			<main className='flex-1 overflow-y-auto pt-32'>
				<div className='p-8 space-y-12'>
					<section id='overview' className='space-y-8'>
						<div className='mb-8'>
							<Link
								href='#overview'
								className='text-2xl font-medium mb-4 group'
							>
								<span className='group-hover:text-foreground text-muted-foreground transition-colors duration-300 ease-in-out'>
									#{' '}
								</span>
								Overview
							</Link>
						</div>
						<div className='space-y-8'>
							<div className='bg-card ring ring-accent p-6'>
								<div className='flex items-center gap-3 mb-4'>
									<Zap className='w-6 h-6 text-primary' />
									<h2 className='text-xl font-semibold text-card-foreground'>
										What is SandSnap?
									</h2>
								</div>
								<div className='space-y-8 text-card-foreground'>
									<p className='text-lg leading-relaxed'>
										SandSnap started as a simple solution to
										a complex problem: building a low-cost,
										camera-based automated mapping system
										for sand grain size analysis.
									</p>
									<div className='bg-accent/50 p-4 border-l-4 border-primary'>
										<p className='font-medium text-accent-foreground mb-2'>
											The Challenge
										</p>
										<i>
											"Build a low-cost, camera-based
											automated mapping system that
											estimates sand grain size
											distribution and classifies beaches,
											with GNSS/GPS integration."
										</i>
									</div>
									<p className='text-lg leading-relaxed'>
										What began as a software team's
										exploration into coastal geomorphology
										turned into a comprehensive platform
										that transforms manual sediment analysis
										into automated, research-grade data
										processing.
									</p>
								</div>
							</div>

							<div className='bg-card ring ring-accent p-6'>
								<div className='flex items-center gap-3 mb-4'>
									<Settings className='w-6 h-6 text-primary' />
									<h2 className='text-xl font-semibold text-card-foreground'>
										What We Built
									</h2>
								</div>
								<div className='space-y-4'>
									<p className='text-lg text-card-foreground'>
										A complete end-to-end system that
										transforms a single image into
										comprehensive sediment analysis:
									</p>
									<div className='grid md:grid-cols-2 gap-4'>
										<div className='flex items-start gap-3'>
											<Camera className='w-5 h-5 text-chart-3 mt-1 shrink-0' />
											<div>
												<p className='font-medium text-card-foreground'>
													Input
												</p>
												<p className='text-sm text-muted-foreground'>
													Smartphone, Raspberry Pi, or
													drone image
												</p>
											</div>
										</div>
										<div className='flex items-start gap-3'>
											<Upload className='w-5 h-5 text-chart-3 mt-1 shrink-0' />
											<div>
												<p className='font-medium text-card-foreground'>
													Upload
												</p>
												<p className='text-sm text-muted-foreground'>
													Simple web interface
												</p>
											</div>
										</div>
										<div className='flex items-start gap-3'>
											<BarChart3 className='w-5 h-5 text-chart-3 mt-1 shrink-0' />
											<div>
												<p className='font-medium text-card-foreground'>
													Analysis
												</p>
												<p className='text-sm text-muted-foreground'>
													Complete grain size
													distribution
												</p>
											</div>
										</div>
										<div className='flex items-start gap-3'>
											<MapPin className='w-5 h-5 text-chart-3 mt-1 shrink-0' />
											<div>
												<p className='font-medium text-card-foreground'>
													Mapping
												</p>
												<p className='text-sm text-muted-foreground'>
													GPS-integrated location data
												</p>
											</div>
										</div>
									</div>
								</div>
							</div>

							<div className='bg-card ring ring-accent p-6'>
								<div className='flex items-center gap-3 mb-4'>
									<BarChart3 className='w-6 h-6 text-primary' />
									<h2 className='text-xl font-semibold text-card-foreground'>
										Why This Matters
									</h2>
								</div>
								<div className='space-y-4'>
									<p className='text-card-foreground text-lg'>
										Traditional sediment analysis requires
										extensive manual labor and equipment.
										SandSnap eliminates this complexity:
									</p>
									<div className='grid md:grid-cols-2 gap-4'>
										<div>
											<h4 className='font-medium flex items-center gap-1 text-red-400 mb-2'>
												<X /> Traditional Method
											</h4>
											<ul className='space-y-2 list-disc list-inside text-sm text-muted-foreground'>
												<li>Physical sieving</li>
												<li>Lab equipment</li>
												<li>Drying ovens</li>
												<li>Manual calculations</li>
												<li>
													Hours to days per sample
												</li>
											</ul>
										</div>
										<div>
											<h4 className='font-medium flex items-center gap-1 text-green-400 mb-2'>
												<Check /> SandSnap Method
											</h4>
											<ul className='space-y-2 list-disc list-inside text-sm text-muted-foreground'>
												<li>Single image upload</li>
												<li>Automated processing</li>
												<li>Research-grade results</li>
												<li>Seconds of processing</li>
												<li>Web-based interface</li>
											</ul>
										</div>
									</div>
								</div>
							</div>
						</div>
					</section>

					<section id='hardware' className='space-y-8'>
						<div className='mb-8'>
							<Link
								href='#hardware'
								className='text-2xl font-medium mb-4 group'
							>
								<span className='group-hover:text-foreground text-muted-foreground transition-colors duration-300 ease-in-out'>
									#{' '}
								</span>
								Hardware and Requirements
							</Link>
						</div>

						<div className='bg-card ring ring-accent p-6'>
							<div className='flex items-center gap-3 mb-6'>
								<Camera className='w-6 h-6 text-primary' />
								<h2 className='text-xl font-semibold text-card-foreground'>
									Hardware & Requirements
								</h2>
							</div>
							<div className='space-y-6'>
								<div>
									<h3 className='text-lg font-medium text-card-foreground mb-3'>
										Supported Devices
									</h3>
									<div className='grid grid-cols-2 md:grid-cols-4 gap-3'>
										{[
											'Smartphone',
											'Raspberry Pi',
											'Drone',
											'Any Camera',
										].map((device) => (
											<div
												key={device}
												className='bg-muted p-3 text-center'
											>
												<p className='text-sm font-medium text-muted-foreground'>
													{device}
												</p>
											</div>
										))}
									</div>
								</div>

								<div>
									<h3 className='text-lg font-medium text-card-foreground mb-3'>
										Scale Reference Options
									</h3>
									<div className='space-y-3'>
										<div className='flex items-start gap-3 p-3 bg-accent/30'>
											<div className='w-2 h-2 bg-chart-1 mt-2 shrink-0'></div>
											<div>
												<p className='font-medium text-accent-foreground'>
													Coin-Based Reference
												</p>
												<p className='text-sm text-muted-foreground'>
													Include an Indian coin in
													your image for automatic
													scale detection
												</p>
											</div>
										</div>
										<div className='flex items-start gap-3 p-3 bg-accent/30 '>
											<div className='w-2 h-2 bg-chart-2 mt-2 shrink-0'></div>
											<div>
												<p className='font-medium text-accent-foreground'>
													Height-Based Reference
												</p>
												<p className='text-sm text-muted-foreground'>
													For drones: provide height
													metadata, no coin needed
												</p>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</section>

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

						<div className='bg-card ring ring-accent p-6'>
							<div className='flex items-center gap-3 mb-4'>
								<Zap className='w-6 h-6 text-primary' />
								<h2 className='text-xl font-semibold text-card-foreground'>
									Processing Pipeline
								</h2>
							</div>
							<div className='space-y-4'>
								<p className='text-card-foreground text-lg'>
									Our automated pipeline transforms your image
									into comprehensive sediment data:
								</p>
								<div className='bg-muted p-8'>
									<div className='flex flex-col items-center gap-4 text-sm'>
										<span className='bg-chart-1 text-primary-foreground px-5 py-2'>
											Upload Image
										</span>
										<ArrowDown />
										<span className='bg-chart-2 text-primary-foreground px-5 py-2'>
											Preprocessing
										</span>
										<ArrowDown />
										<span className='bg-chart-3 text-primary-foreground px-5 py-2'>
											Segmentation
										</span>
										<ArrowDown />
										<span className='bg-chart-4 text-primary-foreground px-5 py-2'>
											Scale Calibration
										</span>
										<ArrowDown />
										<span className='bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 px-5 py-2'>
											Analysis
										</span>
										<ArrowDown />
										<span className='bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 px-5 py-2'>
											Results
										</span>
									</div>
								</div>
							</div>
						</div>
					</section>

					<section id='parameters' className='space-y-8'>
						<div className='mb-8'>
							<Link
								href='#overview'
								className='text-2xl font-medium mb-4 group'
							>
								<span className='group-hover:text-foreground text-muted-foreground transition-colors duration-300 ease-in-out'>
									#{' '}
								</span>
								Computed Parameters
							</Link>
						</div>

						<div className='bg-card ring ring-accent p-6'>
							<div className='flex items-center gap-3 mb-4'>
								<BarChart3 className='w-6 h-6 text-primary' />
								<h2 className='text-xl font-semibold text-card-foreground'>
									Computed Parameters
								</h2>
							</div>
							<div className='space-y-4'>
								<p className='text-muted-foreground text-lg'>
									We compute industry-standard granulometric
									indices:
								</p>
								<div className='grid md:grid-cols-2 gap-6'>
									<div>
										<h4 className='font-medium text-foreground mb-2'>
											Sorting & Dispersion
										</h4>
										<ul className='space-y-2 list-disc list-inside text-sm text-muted-foreground'>
											<li>Trask Sorting Index</li>
											<li>Krumbein Index (Qdφ)</li>
											<li>Otto-Inman Dispersion</li>
											<li>Folk-Ward Dispersion (σI)</li>
										</ul>
									</div>
									<div>
										<h4 className='font-medium text-foreground mb-2'>
											Asymmetry & Skewness
										</h4>
										<ul className='space-y-2 list-disc list-inside text-sm text-muted-foreground'>
											<li>Trask Asymmetry</li>
											<li>Inman Asymmetry</li>
											<li>Krumbein Skewness (SKφ)</li>
										</ul>
									</div>
								</div>
							</div>
						</div>
					</section>

					<section id='guidelines' className='space-y-8'>
						<div className='mb-8'>
							<Link
								href='#overview'
								className='text-2xl font-medium mb-4 group'
							>
								<span className='group-hover:text-foreground text-muted-foreground transition-colors duration-300 ease-in-out'>
									#{' '}
								</span>
								Sample Guidelines
							</Link>
						</div>

						<div className='bg-card ring ring-accent p-6'>
							<div className='flex items-center gap-3 mb-4'>
								<ImageIcon className='w-6 h-6 text-primary' />
								<h2 className='text-xl font-semibold text-card-foreground'>
									Sample Guidelines
								</h2>
							</div>
							<div className='space-y-4'>
								<p className='text-muted-foreground text-lg'>
									For best results, follow these guidelines:
								</p>
								<div className='grid gap-4'>
									{[
										'Ensure image is sharp and well-lit',
										'Sand grains should be clearly visible',
										'Include a coin for scale reference (phone images)',
										'Enable GPS metadata in camera settings',
										'For drones: provide height information',
										'Avoid shadows, reflections, and obstructions',
									].map((guideline, index) => (
										<div
											key={index}
											className='flex items-center gap-3 p-3 bg-muted'
										>
											<div className='w-6 h-6 bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium shrink-0'>
												{index + 1}
											</div>
											<p className='text-accent-foreground'>
												{guideline}
											</p>
										</div>
									))}
								</div>
							</div>
						</div>

						<div className='bg-card ring ring-accent text-center p-10 space-y-8'>
							<div className='space-y-2'>
								<h3 className='text-3xl font-medium tracking-tighter text-card-foreground'>
									Ready to Get Started?
								</h3>
								<p className='text-muted-foreground text-lg'>
									Upload your first sand sample and see the
									power of automated sediment analysis.
								</p>
							</div>
							<Link
								href='/test'
								className='bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 py-2 transition-colors'
							>
								Go to Upload Page
							</Link>
						</div>
					</section>
				</div>
			</main>
		</div>
	);
}
