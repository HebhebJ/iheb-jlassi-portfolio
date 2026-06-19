'use client';

import { useState, useRef, useEffect } from 'react';

const CvDropdown = () => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={ref} className='relative'>
      <button
        onClick={() => setOpen((prev) => !prev)}
        className='flex items-center gap-2 text-gray-500 hover:text-gray-300 transition ease'
      >
        <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='currentColor' className='w-5 h-5'>
          <path fillRule='evenodd' d='M4.5 2A1.5 1.5 0 003 3.5v13A1.5 1.5 0 004.5 18h11a1.5 1.5 0 001.5-1.5V7.621a1.5 1.5 0 00-.44-1.06l-4.12-4.122A1.5 1.5 0 0011.378 2H4.5zm2.25 8.5a.75.75 0 000 1.5h6.5a.75.75 0 000-1.5h-6.5zm0 3a.75.75 0 000 1.5h6.5a.75.75 0 000-1.5h-6.5z' clipRule='evenodd' />
        </svg>
        <span>My CV</span>
        <svg
          xmlns='http://www.w3.org/2000/svg'
          viewBox='0 0 20 20'
          fill='currentColor'
          className={`w-4 h-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        >
          <path fillRule='evenodd' d='M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z' clipRule='evenodd' />
        </svg>
      </button>

      {open && (
        <div className='absolute bottom-full left-0 mb-2 w-48 rounded-xl border border-gray-700 bg-[#0a0a0a] shadow-[0_8px_30px_rgb(0,0,0,0.4)] overflow-hidden z-50'>
          <a
            href='/cv-en.pdf'
            download
            className='flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 hover:text-white transition-colors'
          >
            <span className='text-base'>🇬🇧</span>
            <span>English</span>
          </a>
          <div className='border-t border-gray-800' />
          <a
            href='/cv-fr.pdf'
            download
            className='flex items-center gap-3 px-4 py-3 text-sm text-gray-300 hover:bg-gray-800 hover:text-white transition-colors'
          >
            <span className='text-base'>🇫🇷</span>
            <span>French</span>
          </a>
        </div>
      )}
    </div>
  );
};

export default CvDropdown;
