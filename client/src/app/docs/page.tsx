"use client";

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
import Link from 'next/link';
import PipelineDocs from './pipeline';

const navItems = [
	{ id: 'overview', label: 'Overview', icon: BookOpen },
	{ id: 'hardware', label: 'Hardware', icon: Camera },
	{ id: 'pipeline', label: 'Pipeline', icon: Zap },
	{ id: 'parameters', label: 'Parameters', icon: BarChart3 },
	{ id: 'guidelines', label: 'Guidelines', icon: ImageIcon },
];

export default function DocsPage() {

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
								className='flex items-center gap-3 group px-3 py-2 text-md transition-colors duration-300 ease-in-out w-full text-left'
							>
								<item.icon className='w-4 h-4 group-hover:text-foreground transition-colors text-muted-foreground duration-300 ease-in-out' />
								<span className='group-hover:translate-x-1 transition-transform duration-300 ease-in-out'>
									{item.label}
								</span>
							</button>
						))}
					</nav>
				</div>
			</aside>

			<main className='flex-1 overflow-y-auto pt-18'>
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
							<div className='py-6'>
								<div className='flex items-center gap-3 mb-4'>
									<Zap className='w-6 h-6 text-primary' strokeWidth={1}/>
									<h2 className='text-xl font-semibold text-card-foreground'>
										What is SandSnap?
									</h2>
								</div>
								<div className='space-y-8 text-card-foreground'>
									<p>
										SandSnap started as a simple solution to
										a complex problem: building a low-cost,
										camera-based automated mapping system
										for sand grain size analysis.
									</p>
									<div className='bg-accent/25 border border-dashed border-foreground p-8'>
										<p className='font-medium text-primary mb-2'>
											The Challenge
										</p>
										<p>
											Building a low-cost, camera-based
											automated mapping system that
											estimates sand grain size
											distribution and classifies beaches,
											with GNSS/GPS integration.
										</p>
									</div>
									<p>
										What began as a software team's
										exploration into coastal geomorphology
										turned into a comprehensive platform
										that transforms manual sediment analysis
										into automated, research-grade data
										processing.
									</p>
								</div>
							</div>

							<div className='py-6'>
								<div className='flex items-center gap-3 mb-4'>
									<Settings className='w-6 h-6 text-primary' strokeWidth={1}/>
									<h2 className='text-xl font-semibold text-card-foreground'>
										What We Built
									</h2>
								</div>
								<div className='space-y-4'>
									<p className='text-card-foreground'>
										A complete end-to-end system that
										transforms a single image into
										comprehensive sediment analysis:
									</p>
									<div className='grid md:grid-cols-2 gap-4 pt-8'>
										<div className='flex items-start gap-3 p-4 bg-muted/25 border border-dashed border-foreground'>
											<Camera className='w-5 h-5 text-chart-3 mt-1 shrink-0' strokeWidth={1}/>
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
										<div className='flex items-start gap-3 p-4 bg-muted/25 border border-dashed border-foreground'>
											<Upload className='w-5 h-5 text-chart-3 mt-1 shrink-0' strokeWidth={1}/>
											<div>
												<p className='font-medium text-card-foreground'>
													Upload
												</p>
												<p className='text-sm text-muted-foreground'>
													Simple web interface
												</p>
											</div>
										</div>
										<div className='flex items-start gap-3 p-4 bg-muted/25 border border-dashed border-foreground'>
											<BarChart3 className='w-5 h-5 text-chart-3 mt-1 shrink-0' strokeWidth={1}/>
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
										<div className='flex items-start gap-3 p-4 bg-muted/25 border border-dashed border-foreground'>
											<MapPin className='w-5 h-5 text-chart-3 mt-1 shrink-0' strokeWidth={1}/>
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

							<div className='py-6'>
								<div className='flex items-center gap-3 mb-4'>
									<BarChart3 className='w-6 h-6 text-primary' strokeWidth={1}/>
									<h2 className='text-xl font-semibold text-card-foreground'>
										Why This Matters
									</h2>
								</div>
								<div className='space-y-4'>
									<p className='text-card-foreground'>
										Traditional sediment analysis requires
										extensive manual labor and equipment.
										SandSnap eliminates this complexity:
									</p>
									<div className='grid md:grid-cols-2 border border-dashed p-4 border-foreground mt-6'>
										<div className='p-4 flex flex-col items-end'>
											<h4 className='font-medium w-fit text-red-400 mb-2 border border-dashed px-2 py-1 border-red-400'>
												Traditional Method
											</h4>
											<div className='space-y-6 flex flex-col items-end pr-8 -translate-x-8 pt-4 text-xs border-r border-foreground border-dashed pl-8'>
												<div className='border border-dashed p-2 border-foreground w-fit relative'>
                                                    <div className='h-0.5 w-8 absolute top-1/2 -right-8 border-foreground border-dashed border-t'/>
                                                    <span>Physical sieving</span>
                                                    </div>
												<div className='border border-dashed p-2 border-foreground w-fit relative'>
                                                    <div className='h-0.5 w-8 absolute top-1/2 -right-8 border-foreground border-dashed border-t'/>
                                                    <span>Lab equipment</span>
                                                    </div>
												<div className='border border-dashed p-2 border-foreground w-fit relative'>
                                                    <div className='h-0.5 w-8 absolute top-1/2 -right-8 border-foreground border-dashed border-t'/>
                                                    <span>Drying ovens</span>
                                                    </div>
												<div className='border border-dashed p-2 border-foreground w-fit relative'>
                                                    <div className='h-0.5 w-8 absolute top-1/2 -right-8 border-foreground border-dashed border-t'/>
                                                    <span>Manual calculations</span>
                                                    </div>
												<div className='border border-dashed p-2 border-foreground w-fit relative'>
                                                    <div className='h-0.5 w-8 absolute top-1/2 -right-8 border-foreground border-dashed border-t'/>
                                                    <span>Hours to days per sample</span>
                                                    </div>
											</div>
										</div>
										<div className='p-4'>
                                            <h4 className='font-medium w-fit text-green-400 mb-2 border border-dashed px-2 py-1 border-green-400'>SandSnap Method</h4>
                                            <div className='space-y-6 pt-4 text-xs translate-x-8 border-l border-foreground border-dashed pl-16'>
												<div className='border border-dashed p-2 border-foreground w-fit relative'>
                                                    <div className='h-0.5 w-16 absolute top-1/2 -left-16 border-foreground border-dashed border-t'/>
                                                    <span>Single image upload</span>
                                                    </div>
												<div className='border border-dashed p-2 border-foreground w-fit relative'>
                                                    <div className='h-0.5 w-16 absolute top-1/2 -left-16 border-foreground border-dashed border-t'/>
                                                    <span>Automated processing</span>
                                                    </div>
												<div className='border border-dashed p-2 border-foreground w-fit relative'>
                                                    <div className='h-0.5 w-16 absolute top-1/2 -left-16 border-foreground border-dashed border-t'/>
                                                    <span>Research-grade results</span>
                                                    </div>
												<div className='border border-dashed p-2 border-foreground w-fit relative'>
                                                    <div className='h-0.5 w-16 absolute top-1/2 -left-16 border-foreground border-dashed border-t'/>
                                                    <span>Seconds of processing</span>
                                                    </div>
												<div className='border border-dashed p-2 border-foreground w-fit relative'>
                                                    <div className='h-0.5 w-16 absolute top-1/2 -left-16 border-foreground border-dashed border-t'/>
                                                    <span>Web-based interface</span>
                                                    </div>
											</div>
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

						<div className='py-6'>
							<div className='flex items-center gap-3 mb-6'>
								<Camera className='w-6 h-6 text-primary' strokeWidth={1}/>
								<h2 className='text-xl font-semibold text-card-foreground'>
									Hardware & Requirements
								</h2>
							</div>
							<div className='space-y-6'>
								<div>
									<h3 className='text-lg font-medium text-card-foreground mb-3'>
										Supported Devices
									</h3>
									<div className='grid grid-cols-2 md:grid-cols-4 my-8 gap-3'>
										{[
											'Smartphone',
											'Raspberry Pi',
											'Drone',
											'Any Camera',
										].map((device) => (
											<div
												key={device}
												className='bg-muted/25 border border-dashed border-foreground p-3 text-center'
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
									<div className='grid grid-cols-1 md:grid-cols-2 gap-4 my-8'>
										<div className='flex items-start gap-3 p-3 bg-muted/25 border border-dashed border-foreground'>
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
										<div className='flex items-start gap-3 p-3 bg-muted/25 border border-dashed border-foreground'>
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

					<PipelineDocs />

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

						<div className='py-6'>
							<div className='flex items-center gap-3 mb-4'>
								<BarChart3 className='w-6 h-6 text-primary' strokeWidth={1}/>
								<h2 className='text-xl font-semibold text-card-foreground'>
									Computed Parameters
								</h2>
							</div>
							<div className='space-y-4'>
								<p className='text-muted-foreground text-lg'>
									We compute industry-standard granulometric
									indices:
								</p>
								<div className='space-y-8'>
									<div>
										<h4 className='font-medium text-foreground mb-2'>
											Sorting & Dispersion
										</h4>
										<div className='flex flex-wrap gap-4 py-4 text-sm'>
											<div className='bg-muted/25 border border-dashed border-foreground p-3 text-center'>Trask Sorting Index</div>
											<div className='bg-muted/25 border border-dashed border-foreground p-3 text-center'>Krumbein Index (Qdφ)</div>
											<div className='bg-muted/25 border border-dashed border-foreground p-3 text-center'>Otto-Inman Dispersion</div>
											<div className='bg-muted/25 border border-dashed border-foreground p-3 text-center'>Folk-Ward Dispersion (σI)</div>
										</div>
									</div>
									<div>
										<h4 className='font-medium text-foreground mb-2'>
											Asymmetry & Skewness
										</h4>
										<div className='flex flex-wrap gap-4 py-4 text-sm'>
											<div className='bg-muted/25 border border-dashed border-foreground p-3 text-center'>Trask Asymmetry</div>
											<div className='bg-muted/25 border border-dashed border-foreground p-3 text-center'>Inman Asymmetry</div>
											<div className='bg-muted/25 border border-dashed border-foreground p-3 text-center'>Krumbein Skewness (SKφ)</div>
										</div>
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

						<div className='py-6'>
							<div className='flex items-center gap-3 mb-4'>
								<ImageIcon className='w-6 h-6 text-primary' strokeWidth={1}/>
								<h2 className='text-xl font-semibold text-card-foreground'>
									Sample Guidelines
								</h2>
							</div>
							<div className='space-y-4'>
								<p className='text-muted-foreground text-lg'>
									For best results, follow these guidelines:
								</p>
								<div className='grid gap-2'>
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
											className='flex items-center gap-3 py-1'
										>
											<div className='w-6 h-6 ring ring-primary/30 text-primary flex items-center justify-center text-sm font-medium shrink-0'>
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

						<div className='bg-card border border-dashed border-foreground p-12 text-center space-y-8'>
							<div className='space-y-2'>
								<h3 className='text-xl font-medium tracking-tighter text-card-foreground'>
									Ready to Get Started?
								</h3>
								<p className='text-muted-foreground text-sm'>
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
