'use client';

import { useState, useCallback, useEffect } from 'react';

interface ScreenshotGalleryProps {
  images: string[];
  title: string;
}

const ScreenshotGallery = ({ images, title }: ScreenshotGalleryProps) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const openLightbox = (index: number) => {
    setActiveIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false);
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen, closeLightbox, goNext, goPrev]);

  useEffect(() => {
    if (lightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [lightboxOpen]);

  if (images.length === 0) return null;

  return (
    <div className='w-full'>
      <h2 className='font-bold text-xl tracking-tight mb-5 text-white'>Screenshots</h2>

      {/* Grid layout */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-3'>
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => openLightbox(i)}
            className={`
              group relative rounded-xl border border-gray-800 bg-[#080809] overflow-hidden
              hover:border-gray-600 transition-all duration-300 cursor-zoom-in
              ${i === 0 && images.length >= 3 ? 'md:col-span-2' : ''}
            `}
          >
            <div className='aspect-video'>
              <img
                src={src}
                alt={`${title} screenshot ${i + 1}`}
                className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-500'
                loading='lazy'
              />
            </div>
            {/* Overlay on hover */}
            <div className='absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-center justify-center'>
              <svg
                xmlns='http://www.w3.org/2000/svg'
                width='24'
                height='24'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
                strokeLinecap='round'
                strokeLinejoin='round'
                className='text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 scale-75 group-hover:scale-100'
              >
                <circle cx='11' cy='11' r='8' />
                <line x1='21' y1='21' x2='16.65' y2='16.65' />
                <line x1='11' y1='8' x2='11' y2='14' />
                <line x1='8' y1='11' x2='14' y2='11' />
              </svg>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className='fixed inset-0 z-50 bg-black/95 flex items-center justify-center'
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className='absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-50 p-2'
          >
            <svg xmlns='http://www.w3.org/2000/svg' width='28' height='28' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
              <line x1='18' y1='6' x2='6' y2='18' />
              <line x1='6' y1='6' x2='18' y2='18' />
            </svg>
          </button>

          {/* Counter */}
          <div className='absolute top-4 left-4 text-sm text-gray-400 font-medium'>
            {activeIndex + 1} / {images.length}
          </div>

          {/* Prev arrow */}
          {images.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors p-2 z-50'
            >
              <svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                <polyline points='15 18 9 12 15 6' />
              </svg>
            </button>
          )}

          {/* Next arrow */}
          {images.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors p-2 z-50'
            >
              <svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
                <polyline points='9 18 15 12 9 6' />
              </svg>
            </button>
          )}

          {/* Image */}
          <div
            className='max-w-[90vw] max-h-[85vh] flex items-center justify-center'
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[activeIndex]}
              alt={`${title} screenshot ${activeIndex + 1}`}
              className='max-w-full max-h-[85vh] object-contain rounded-lg'
            />
          </div>

          {/* Thumbnail strip */}
          {images.length > 1 && (
            <div className='absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 max-w-[90vw] overflow-x-auto px-2 py-2'>
              {images.map((src, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setActiveIndex(i); }}
                  className={`
                    shrink-0 w-14 h-10 rounded overflow-hidden border-2 transition-all
                    ${i === activeIndex ? 'border-white opacity-100' : 'border-transparent opacity-50 hover:opacity-80'}
                  `}
                >
                  <img src={src} alt='' className='w-full h-full object-cover' />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ScreenshotGallery;
