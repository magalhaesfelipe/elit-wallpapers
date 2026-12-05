import { Icon } from '@iconify/react';
import type { Dispatch, SetStateAction } from 'react';
import { folders } from '../constants/folderStructure';

export type Layout = 'default' | 'flexible';

interface CategoryProps {
	currentFolderName: string;
	setCurrentFolderName: (name: string) => void;
	selectedFolder: Record<string, any>;
	setSelectedFolder: (name: string) => void;
	showSubDropdown: string[];
	setShowSubDropdown: (paths: string[]) => void;
	layout: any;
	setLayout: Dispatch<SetStateAction<Layout>>;
}

export const Categories2 = ({
	currentFolderName,
	setCurrentFolderName,
	selectedFolder,
	setSelectedFolder,
	showSubDropdown,
	setShowSubDropdown,
	layout,
	setLayout,
}: CategoryProps) => {
	const togglePath = (path: string) => {
		if (showSubDropdown.includes(path)) {
			setShowSubDropdown(showSubDropdown.filter((p) => !p.startsWith(path)));
		} else {
			setShowSubDropdown([...showSubDropdown, path]);
		}
	};

	function renderOptions(folder, inDropdown = false) {
		if (folder.subCategories?.length === 0) {
			return (
				<button
					onMouseDown={() => {
						setSelectedFolder(folder);
						setCurrentFolderName(folder?.categoryLabel);
					}}
					type='button'
					className={`bg-bg hover:bg-bg3 flex w-full cursor-pointer items-center justify-center rounded-sm px-2 py-1 text-center text-[13px] font-semibold transition-colors duration-150 ${
						currentFolderName === folder?.categoryLabel
							? 'text-highlight2'
							: 'text-base2'
					}`}
				>
					{folder?.categoryLabel || '-'}
				</button>
			);
		} else {
			// for (let x = 0; x < folder?.subCategories?.length; x++) {
			//   renderOptions(folder.subCategories[x]);
			// }

			return (
				<div className='relative'>
					<button
						onClick={() => togglePath(folder?.path)}
						type='button'
						className={`bg-bg hover:bg-bg3 relative flex w-full cursor-pointer items-center justify-center rounded-sm px-2 py-1 text-center text-[13px] text-sm font-semibold transition-colors duration-100 ${
							selectedFolder?.path?.includes(folder?.categoryLabel)
								? 'text-highlight2'
								: 'text-base2'
						}`}
					>
						<span>
							{inDropdown
								? folder?.categoryLabel
								: selectedFolder?.path?.includes(folder?.path)
									? selectedFolder?.path?.replaceAll('/', ' / ')
									: folder?.path?.replaceAll('/', ' / ')}
						</span>
					</button>

					{showSubDropdown.includes(folder?.path) && (
						<div className='bg-bg border-bg2 absolute top-full left-0 z-50 mt-1 min-w-max rounded-2xl border-2 p-2'>
							{folder?.subCategories.map((sc) => (
								<div key={sc.id} className='p-2'>
									{renderOptions(sc, true)}
								</div>
							))}
						</div>
					)}
				</div>
			);
		}
	}

	return (
		<div className='relative flex items-center gap-2'>
			{/* Layout button */}
			<div className='bg-amber400 right-0 flex items-center justify-center'>
				{layout === 'default' ? (
					<button
						onClick={() => {
							if (layout === 'default') {
								setLayout('flexible');
							} else {
								setLayout('default');
							}
						}}
						title='Change view'
						type='button'
						className={`${layout === 'default' ? 'text-highlight hover:text-highlight2' : 'text-base2 hover:text-highlight2'} bg-base2/0 hover:bg-base2/15 cursor-pointer rounded-full p-2.5 transition duration-150`}
					>
						<Icon icon='akar-icons:grid' className='size-4 text-lg' />
					</button>
				) : (
					<button
						onClick={() => {
							if (layout === 'flexible') {
								setLayout('default');
							} else {
								setLayout('flexible');
							}
						}}
						title='Change view'
						type='button'
						className='text-base2 bg-base2/0 hover:bg-base2/15 cursor-pointer rounded-full p-2.5 transition duration-150'
					>
						<Icon icon='andrsrxn:grid-random' className='size-4 text-lg' />
					</button>
				)}
			</div>

			{/* Category options */}
			{folders?.map((folder) => {
				return <div key={folder.id}>{renderOptions(folder, false)}</div>;
			})}
		</div>
	);
};
