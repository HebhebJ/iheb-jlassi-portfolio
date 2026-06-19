'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const animation = {
  hide: { y: -8, opacity: 0 },
  show: {
    y: 0,
    opacity: 1,
  },
};

const HeaderAnimation = ({ children }: { children: React.ReactNode; }) => {

  const classNames = (...classes: string[]) => classes.filter(Boolean).join(' ');

  const [scrollPosition, setScrollPosition] = useState(0);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.pageYOffset;
      
      // Show header when at top
      if (currentY < 80) {
        setHidden(false);
      } else if (currentY > lastScrollY) {
        // Scrolling down
        setHidden(true);
      } else {
        // Scrolling up
        setHidden(false);
      }
      
      setLastScrollY(currentY);
      setScrollPosition(currentY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <motion.header
      className={classNames(
        scrollPosition > 0 ? 'backdrop-blur-md bg-black/30' : '',
        'w-full fixed top-0 left-0 right-0 flex flex-col justify-center items-center z-50 transition ease-in-out mx-auto'
      )}
      initial={animation.hide}
      animate={{
        y: hidden ? -100 : 0,
        opacity: hidden ? 0 : 1,
      }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
    >
      {children}
    </motion.header>
  )
}

export default HeaderAnimation;
