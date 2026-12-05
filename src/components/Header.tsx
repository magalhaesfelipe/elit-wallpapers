import { Icon } from '@iconify/react';
import { useEffect, useLayoutEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const Header = () => {
	const location = useLocation();
	const navigate = useNavigate();
	const [repoData, setRepoData] = useState<any>();

	const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

	function updateTheme() {
		setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
	}

	useLayoutEffect(() => {
		document.documentElement.dataset.theme = theme;
		localStorage.setItem('theme', theme);
	}, [theme]);

	useEffect(() => {
		async function fetchRepoData() {
			try {
				const response = await fetch(
					'https://api.github.com/repos/magalhaesfelipe/elitist-wallpapers',
				);

				if (!response.ok) {
					throw new Error(`HTTP error ${response.status}`);
				}

				const data = await response.json();

				setRepoData(data);
			} catch (error) {
				console.error('Failed to fetch repository data:', error);
			}
		}

		fetchRepoData();
	}, []);

	return (
		<div className='text-base1 flex h-20 items-center justify-between px-[1.7%]'>
			<div className='flex h-full items-center gap-2'>
				<Icon
					icon='boxicons:image-alt'
					onClick={() => {
						if (location.pathname === '/') return;

						navigate('/');
					}}
					className='text-highlight2 size-13 cursor-pointer'
				/>

				<h1 className='flex flex-col text-xl leading-5 font-medium'>
					<span>Elit</span>
					<span>Wallpapers </span>
				</h1>

				<div className='text-base2/30 flex h-full items-end pb-4 pl-1 text-xs'>
					<span className=''>sys.v1</span>
				</div>
			</div>

			<div className='flex items-center p-1'>
				<div className='border-bg2/95 size-7 rotate-45 border-t border-r'></div>
				<div className='border-bg2/95 -mr-3.75 -ml-3.75 flex items-center gap-4 border-y px-7 py-1'>
					<div
						title='Stars on Github'
						className='hover:bg-bg2 cursor-pointer rounded-full bg-transparent p-1.5'
					>
						<a
							href='https://github.com/magalhaesfelipe/elitist-wallpapers'
							target='_blank'
							rel='noopener noreferrer'
							className='flex items-center justify-center gap-0.75'
						>
							<Icon
								icon='ant-design:star-filled'
								className='cursor-pointer text-[18px]'
							/>
							<span className='text-sm'>{repoData?.stargazers_count}</span>
						</a>
					</div>

					<div
						title='Source code'
						className='hover:bg-bg2 cursor-pointer rounded-full bg-transparent p-1.5'
					>
						<a
							href='https://github.com/magalhaesfelipe/elitist-wallpapers'
							target='_blank'
							rel='noopener noreferrer'
						>
							<Icon icon='akar-icons:github-fill' className='cursor-pointer' />
						</a>
					</div>

					<button
						title='About'
						onClick={() => {
							if (location.pathname === '/about') return;
							navigate('/about');
						}}
						type='button'
						className='hover:bg-bg2 cursor-pointer rounded-full bg-transparent p-1.5'
					>
						<Icon icon='bi:info-circle' className='cursor-pointer' />
					</button>

					<button
						onClick={() => updateTheme()}
						type='button'
						title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
						className='hover:bg-bg2 cursor-pointer rounded-full bg-transparent p-1.5'
					>
						{theme === 'dark' ? (
							<Icon icon='carbon:light' className='cursor-pointer' />
						) : (
							<Icon icon='carbon:moon' className='cursor-pointer' />
						)}
					</button>
				</div>

				<div className='border-bg2/95 size-7.5 rotate-45 border-t border-r'></div>
			</div>
		</div>
	);
};
