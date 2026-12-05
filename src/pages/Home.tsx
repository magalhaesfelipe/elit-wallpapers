import { Fragment, useEffect, useRef, useState } from 'react';
import { Categories2 } from '../components/Categories2';
import { Footer } from '../components/Footer';
import { folders, generateUrlStrings } from '../constants/folderStructure';
import { Card } from './Card';

export const Home = () => {
	const initialFolder = folders[0];
	const [currentFolderName, setCurrentFolderName] = useState('minimal');
	const [selectedFolder, setSelectedFolder] = useState(initialFolder);
	const [showSubDropdown, setShowSubDropdown] = useState<string[]>([]);
	const urls = generateUrlStrings(selectedFolder);
	const categoriesRef = useRef<HTMLDivElement>(null);
	const [layout, setLayout] = useState<'default' | 'flexible'>('default');

	const containerClass =
		layout === 'default'
			? 'grid grid-cols-3 gap-[0.4px]'
			: 'columns-3 gap-[0.5px]';

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (
				categoriesRef.current &&
				!categoriesRef.current.contains(event.target as Node)
			) {
				setShowSubDropdown([]);
			}
		};
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, [setShowSubDropdown]);

	return (
		<>
			<div className='px-3 pt-0 pb-10'>
				<div
					ref={categoriesRef}
					className='border-bg2 mb-5 flex w-full flex-col gap-1 border-b px-1.5 py-2'
				>
					<Categories2
						currentFolderName={currentFolderName}
						setCurrentFolderName={setCurrentFolderName}
						selectedFolder={selectedFolder}
						setSelectedFolder={setSelectedFolder}
						showSubDropdown={showSubDropdown}
						setShowSubDropdown={setShowSubDropdown}
						layout={layout}
						setLayout={setLayout}
					/>
				</div>

				<div className={containerClass}>
					{urls.map((url) => (
						<Fragment key={url}>
							<Card url={url} layout={layout} />
						</Fragment>
					))}
				</div>
			</div>
			<Footer />
		</>
	);
};
