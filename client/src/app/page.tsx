'use client';
import Container from '@/components/common/container';
import { Button } from '@/components/ui/button';
import { ImageDataType } from '@/types/main';
import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { PredictionData } from './prediction-data';

export default function Home() {
	const [imagesData, setImagesData] = useState<ImageDataType[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [backendError, setBackendError] = useState<boolean>(false);
	const [noData, setNoData] = useState<boolean>(false);
	const [myImages, setMyImages] = useState<Record<string, string>>({});
	const objectUrlsRef = useRef<string[]>([]);
	const IMAGE_BASE_URL = 'http://127.0.0.1:8080/uploads/';

	const fetchImageEndpoint = async (id: number) => {
		const url = `http://127.0.0.1:8080/getimage/${id}`;
		try {
			const blobResponse = await axios.get(url, { responseType: 'blob' });
			const blob = blobResponse.data;
			if (
				blob &&
				blob.size > 100 &&
				blob.type &&
				blob.type.startsWith('image/')
			) {
				const objectUrl = URL.createObjectURL(blob);
				objectUrlsRef.current.push(objectUrl);
				return { src: objectUrl, image_id: undefined };
			}
		} catch (err) {}

		try {
			const jsonResp = await axios.get(url);
			const data = jsonResp.data;
			if (
				data &&
				typeof data.image_id === 'string' &&
				data.image_id.length
			) {
				const builtUrl = `${IMAGE_BASE_URL}${encodeURIComponent(
					data.image_id
				)}`;
				return { src: builtUrl, image_id: data.image_id };
			}
		} catch (err) {}

		return null;
	};

	useEffect(() => {
		let mounted = true;
		const fetchData = async () => {
			try {
				const response = await fetch('http://localhost:8080/image');
				const data = await response.json();
				if (!Array.isArray(data)) {
					throw new Error('Invalid data format: expected array');
				}
				if (!mounted) return;
				setImagesData((prevData) => {
					const hasChanged =
						JSON.stringify(prevData) !== JSON.stringify(data);
					return hasChanged ? data : prevData;
				});
				setBackendError(false);
				setNoData(data.length === 0);
			} catch (error) {
				console.error('Error fetching images:', error);
				if (mounted) {
					setBackendError(true);
					setNoData(false);
				}
			} finally {
				if (mounted) setLoading(false);
			}
		};

		fetchData();
		const intervalId = setInterval(fetchData, 1000);
		return () => {
			mounted = false;
			clearInterval(intervalId);
		};
	}, []);

	useEffect(() => {
		let cancelled = false;

		const fetchAllImages = async () => {
			const nextImagesMap: Record<string, string> = { ...myImages };

			await Promise.all(
				imagesData.map(async (item) => {
					if (item.image_id && nextImagesMap[item.image_id]) return;

					const result = await fetchImageEndpoint(item.id);
					if (cancelled) return;
					if (result && result.src) {
						const key =
							item.image_id ?? result.image_id ?? String(item.id);
						nextImagesMap[key] = result.src;
					}
				})
			);

			if (!cancelled) {
				setMyImages(nextImagesMap);
			}
		};

		if (imagesData.length > 0) fetchAllImages();

		return () => {
			cancelled = true;
		};
	}, [imagesData]);

	useEffect(() => {
		return () => {
			for (const url of objectUrlsRef.current) {
				try {
					URL.revokeObjectURL(url);
				} catch {}
			}
			objectUrlsRef.current = [];
		};
	}, []);

	return (
		<div className='flex flex-1 scroll-auto py-18'>
			<div className='flex h-full w-full flex-1 flex-col gap-2 p-2 md:p-10'>
				<div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-2'>
					<div className='h-20 w-full border border-dashed border-foreground bg-accent/25 flex p-4 items-center relative gap-2 '>
						<h1>
							Total Images:{' '}
							{backendError ? 'N/A' : imagesData.length}
							<br />
							<span className='text-xs font-light tracking-tight'>
								Total number of images processed.
							</span>
						</h1>
					</div>
					<div className='h-20 w-full border border-dashed border-foreground bg-accent/25 flex p-4 items-center relative gap-2 '>
						<h1>
							Failure Rate:{' '}
							{backendError ? 'N/A' : imagesData.length}
							<br />
							<span className='text-xs font-light tracking-tight'>
								Failure rate of image processing.
							</span>
						</h1>
					</div>
					<div className='h-20 w-full border border-dashed border-foreground bg-accent/25 flex p-4 items-center relative gap-2'>
						<h1>
							Average Response Time: {backendError ? 'N/A' : ''}
							<br />
							<span className='text-xs font-light tracking-tight'>
								Average time it takes to analyize image.
							</span>
						</h1>
					</div>
				</div>
				<div className='h-full'>
					{backendError ? (
						<div className='h-full p-4 bg-red-100 text-center dark:bg-red-900/20 border border-dashed border-red-300 dark:border-red-700 flex items-center justify-center'>
							<div>
								<p className='text-red-800 dark:text-red-200 font-semibold'>
									Backend might be down
								</p>
								<p className='text-red-600 dark:text-red-300 text-sm'>
									Unable to connect to the server. Please
									check if the backend is running.
								</p>
							</div>
						</div>
					) : noData && !loading ? (
						<div className='h-full p-4 bg-yellow-100 dark:bg-yellow-900/20 border border-yellow-300 dark:border-yellow-700 rounded-lg flex items-center justify-center'>
							<div>
								<p className='text-yellow-800 dark:text-yellow-200 font-semibold'>
									No data found
								</p>
								<p className='text-yellow-600 dark:text-yellow-300 text-sm'>
									There are no images available. Upload some
									samples to get started.
								</p>
							</div>
						</div>
					) : (
						<div className='h-full flex gap-2'>
							<div className='h-full w-full'>
								<div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
									{loading
										? Array.from({ length: 6 }).map(
												(_, index) => (
													<div
														key={index}
														className='rounded-lg overflow-hidden bg-accent animate-pulse'
													>
														<div className='w-full h-48 bg-muted'></div>
														<div className='p-4'>
															<div className='h-4 bg-muted'></div>
															<div className='space-y-2'>
																<div className='h-3 bg-muted rounded w-1/2'></div>
																<div className='h-3 bg-muted rounded w-5/6'></div>
																<div className='h-3 bg-muted rounded w-4/6'></div>
															</div>
														</div>
													</div>
												)
										  )
										: imagesData.map((image) => {
												const src =
													(image.image_id &&
														myImages[
															image.image_id
														]) ||
													myImages[
														String(image.id)
													] ||
													'';

												return (
													<div
														key={image.id}
														className='rounded-lg overflow-hidden bg-muted flex flex-col'
													>
														<div
															className='relative w-full'
															style={{
																paddingTop:
																	'60%',
															}}
														>
															{src ? (
																<Image
																	src={src}
																	alt={
																		image.image_id ??
																		`image-${image.id}`
																	}
																	fill
																	className='object-cover'
																/>
															) : (
																<div className='absolute inset-0 bg-muted flex items-center justify-center'>
																	<span className='text-xs'>
																		No
																		preview
																		yet
																	</span>
																</div>
															)}

															{image.data ===
																null && (
																<div className='absolute inset-0 flex items-center justify-center bg-background/40 backdrop-blur-[1px] z-10'>
																	<h1 className='animate-pulse'>
																		Analyzing
																		The
																		Image...
																	</h1>
																</div>
															)}
														</div>
														<div className='p-4 grow'>
															<Link
																href={
																	image.data ===
																	null
																		? '#'
																		: `/feed/data/${image.id}`
																}
															>
																<Button
																	className='w-full'
																	disabled={
																		image.data ===
																		null
																	}
																>
																	{image.data ===
																	null
																		? 'Wait for model response'
																		: 'Know more about this sample'}
																</Button>
															</Link>
															<PredictionData
																data={
																	image.data
																}
															/>
														</div>
													</div>
												);
										  })}
								</div>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
