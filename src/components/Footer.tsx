import { useLocation, useNavigate } from 'react-router-dom';

export const Footer = () => {
	const navigate = useNavigate();
	const location = useLocation();

	return (
		<div className='text-base2 border-base1/5 mt-30 grid h-55 grid-cols-4 justify-center gap-4 border-t p-3'>
			<div className='border-base1/5 flex h-full flex-col justify-between border-r p-3.5 pb-4 text-[10px]'>
				<span>SYSTEM ID</span>
				<ul className='text-base3'>
					<option value=''>ELITWALLPAPERS.COM ©</option>
					<option value=''>ALL RIGHTS RESERVED.</option>
				</ul>
			</div>

			<div className='border-base1/5 flex h-full flex-col justify-between border-r p-3.5 text-[10px]'>
				<span>STACK</span>
				<ul className='text-base3'>
					<option value=''>REACT</option>
					<option value=''>TAILWINDCSS</option>
				</ul>
			</div>

			<div className='border-base1/5 flex h-full flex-col justify-between border-r p-3.5 text-[10px]'>
				<span>NAVIGATION</span>

				<ul className='text-base3'>
					<option
						value=''
						onClick={() => {
							if (location.pathname === '/') return;
							navigate('/');
						}}
						className='hover:text-highlight2 cursor-pointer'
					>
						{'→ HOME'}
					</option>

					<option
						value=''
						onClick={() => {
							if (location.pathname === '/about') return;
							navigate('/about');
						}}
						className='hover:text-highlight2 cursor-pointer'
					>
						{'→ ABOUT'}
					</option>

					<a
						href='https://github.com/magalhaesfelipe/elitist-wallpapers'
						target='_blank'
						rel='noopener'
					>
						<option value='' className='hover:text-highlight2 cursor-pointer'>
							{'→ GITHUB'}
						</option>
					</a>
				</ul>
			</div>

			<div className='border-base1/5 flex h-full flex-col justify-between p-3.5 text-[10px]'>
				<span>ENJOYING THE PLATFORM? ^_^</span>
				<ul className='text-base3 ext-wrap'>
					<option value='' className='text-wrap'>
						IF YOU FIND IT USEFUL, GIVE US A ⭐ ON
						<strong className='text-base1! font-bold!'>GITHUB</strong>.
					</option>
					<option value='' className='text-wrap'>
						A STAR HELPS OTHERS DISCOVER THE PROJECT.
					</option>
				</ul>
			</div>
		</div>
	);
};
