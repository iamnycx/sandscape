'use client';

import { FileUpload } from '@/components/ui/file-upload';
import axios from 'axios';
import { useState } from 'react';
import { toast } from 'sonner';
import {
	IconCamera,
	IconCoin,
	IconDrone,
	IconEye,
	IconGps,
	IconShadow,
} from '@tabler/icons-react';
import { ChevronDown, ChevronRight } from 'lucide-react';

export default function Anal() {
	const [files, setFiles] = useState<File[]>([]);

	const uploadFile = async () => {
		try {
			await axios.post('http://127.0.0.1:8080/image/', {
				file: files[0],
			});
			toast.success('Image Uploaded Successfully');
			setFiles([]);
		} catch (error) {
			toast.error('Failed to upload the image');
		}
	};

	const handleFileUpload = () => {
		uploadFile();
	};

	return (
		<div className='pt-15'>
			<h1 className='text-md p-10'>Upload Sample</h1>
			<div className='flex justify-between gap-32 px-10 items-end h-[75vh]'>
				<div className='flex-col flex gap-8 justify-between h-full'>
					<div className='flex items-center h-full justify-center'>
						<div className='flex flex-col gap-1 items-center justify-center'>
							<span className='bg-chart-2 font-medium uppercase tracking-wide text-background px-4 py-2'>
								Upload the Image
							</span>
							<ChevronDown />
							<ChevronDown />
							<span className='bg-chart-2 font-medium uppercase tracking-wide text-background px-4 py-2'>
								Processing
							</span>
							<ChevronDown />
							<ChevronDown />
							<span className='bg-chart-2 font-medium uppercase tracking-wide text-background px-4 py-2'>
								Get the Results
							</span>
						</div>
					</div>

					<div>
						<ul className='space-y-6'>
							<li className='flex items-start space-x-3'>
								<IconCamera className='w-5 h-5 text-primary mt-0.5 shrink-0' />
								<span>Ensure image is sharp and well-lit</span>
							</li>
							<li className='flex items-start space-x-3'>
								<IconEye className='w-5 h-5 text-primary mt-0.5 shrink-0' />
								<span>
									Sand grains should be clearly visible
								</span>
							</li>
							<li className='flex items-start space-x-3'>
								<IconCoin className='w-5 h-5 text-primary mt-0.5 shrink-0' />
								<span>
									Include a coin for scale reference (phone
									images)
								</span>
							</li>
							<li className='flex items-start space-x-3'>
								<IconGps className='w-5 h-5 text-primary mt-0.5 shrink-0' />
								<span>
									Enable GPS metadata in camera settings
								</span>
							</li>
							<li className='flex items-start space-x-3'>
								<IconDrone className='w-5 h-5 text-primary mt-0.5 shrink-0' />
								<span>
									For drones: provide height information
								</span>
							</li>
							<li className='flex items-start space-x-3'>
								<IconShadow className='w-5 h-5 text-primary mt-0.5 shrink-0' />
								<span>
									Avoid shadows, reflections, and obstructions
								</span>
							</li>
						</ul>
					</div>
				</div>
				<div className='flex justify-between items-center'>
					<FileUpload onChange={handleFileUpload} />
				</div>
			</div>
		</div>
	);
}
