import { cn } from '@/lib/utils';
import { useRef, useState, useEffect } from 'react';
import { IconUpload } from '@tabler/icons-react';
import { useDropzone } from 'react-dropzone';

export const FileUpload = ({
	onChange,
}: {
	onChange?: (files: File[]) => void;
}) => {
	const [files, setFiles] = useState<File[]>([]);
	const [backendUp, setBackendUp] = useState(false);
	const fileInputRef = useRef<HTMLInputElement>(null);

	useEffect(() => {
		const checkBackend = async () => {
			try {
				const res = await fetch('/api/health');
				setBackendUp(res.ok);
			} catch {
				setBackendUp(false);
			}
		};
		checkBackend();
		const interval = setInterval(checkBackend, 30000);
		return () => clearInterval(interval);
	}, []);

	const handleFileChange = (newFiles: File[]) => {
		const singleFile = newFiles.slice(0, 1);
		setFiles(singleFile);
		onChange && onChange(singleFile);
	};

	const handleClick = () => {
		fileInputRef.current?.click();
	};

	const { getRootProps, isDragActive } = useDropzone({
		multiple: false,
		noClick: true,
		accept: {
			'image/*': [],
		},
		disabled: !backendUp,
		onDrop: handleFileChange,
		onDropRejected: (error) => {
			console.log(error);
		},
	});

	return (
		<div className='flex items-center' {...getRootProps()}>
			<div
				onClick={handleClick}
				className='p-10 group/file h-[75vh] flex justify-center cursor-pointer w-full relative bg-muted/30 ring ring-accent overflow-hidden'
			>
				<input
					ref={fileInputRef}
					id='file-upload-handle'
					type='file'
					accept='image/*'
					multiple={false}
					disabled={!backendUp}
					onChange={(e) =>
						handleFileChange(Array.from(e.target.files || []))
					}
					className='hidden'
				/>
				<div className='flex flex-col items-center justify-center'>
					<p className='relative z-20 font-medium text-xl'>
						Upload Sand Sample
					</p>

					<div className='relative w-full mt-20 max-w-xl mx-auto'>
						{files.length > 0 &&
							files.map((file, idx) => (
								<div
									key={'file' + idx}
									className={cn(
										'relative overflow-hidden z-40 flex flex-col items-start justify-start md:h-24 p-4 mt-4 w-full mx-auto',
										'shadow-sm'
									)}
								>
									<div className='flex justify-between w-full items-center gap-4'>
										<p className='truncate max-w-xs'>
											{file.name}
										</p>
										<p className='px-2 py-1 w-fit shrink-0 text-sm shadow-input'>
											{(
												file.size /
												(1024 * 1024)
											).toFixed(2)}{' '}
											MB
										</p>
									</div>

									<div className='flex text-sm md:flex-row flex-col items-start md:items-center w-full mt-2 justify-between'>
										<p className='px-1 py-0.5 bg-muted '>
											{file.type}
										</p>

										<p>
											modified{' '}
											{new Date(
												file.lastModified
											).toLocaleDateString()}
										</p>
									</div>
								</div>
							))}
						{!files.length && (
							<div
								className={cn(
									'relative z-40 ring ring-accent flex items-center justify-center h-32 mt-4 w-full max-w-[8rem] mx-auto',
									'shadow-[0px_10px_50px_rgba(0,0,0,0.1)]'
								)}
							>
								{isDragActive ? (
									<p className='flex flex-col items-center'>
										Drop it
										<IconUpload className='h-4 w-4' />
									</p>
								) : (
									<IconUpload className='h-4 w-4' />
								)}
							</div>
						)}

						{!files.length && (
							<div className='absolute opacity-0 border border-dashed inset-0 z-30 bg-transparent flex items-center justify-center h-32 mt-4 w-full max-w-[8rem] mx-auto'></div>
						)}
					</div>

					<p className='relative z-20 tracking-tight text-balance leading-relaxed text-center mt-16'>
						{backendUp
							? 'Drag or drop your image here or click to upload'
							: 'Backend is down. Check if the backend is running'}
					</p>
				</div>
			</div>
		</div>
	);
};
