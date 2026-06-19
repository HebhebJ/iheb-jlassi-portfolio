import '../../styles/globals.css';
import clsx from 'clsx';
import local from 'next/font/local';
import Header from '@/components/ui/Header';
import Footer from '@/components/ui/Footer';
import Head from '../head';
import FlareCursor from '@/components/ui/FlareCursor';
import AmbientBackground from '@/components/ui/AmbientBackground';
import FloatingParticles from '@/components/ui/FloatingParticles';

const graphik = local({
  src: [
    {
      path: '../../public/fonts/Graphik-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../../public/fonts/Graphik-Medium.ttf',
      weight: '600',
      style: 'bold',
    },
  ],
  variable: '--font-graphik',
  display: 'swap',
});

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html
      lang='en'
      className={clsx(
        'text-black bg-white dark:text-white dark:bg-[#111010]',
        graphik.variable
      )}
    >
      <head>
        <link rel='icon' type='image/svg+xml' href='/favicon.svg' />
        <Head />
      </head>

      <body className='bg-[#080809] transition ease relative pt-20'>

        <AmbientBackground />
        <FloatingParticles />

        <Header />

        <main className='flex flex-col justify-center items-center mx-auto relative z-10'>

          <FlareCursor />

          {children}

        </main>

        <Footer />

      </body>
    </html>
  )
}

export default RootLayout;
