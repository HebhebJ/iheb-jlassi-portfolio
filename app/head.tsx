'use client';

import { usePathname } from 'next/navigation';

const Head = () => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const pathname = usePathname() as string;

  const titleFixedToShow = pathname.slice(1).charAt(0).toUpperCase() + pathname.slice(2);

  const meta = {
    title: `Iheb Jlassi ${pathname === '/' ? '' : '- ' + titleFixedToShow}`,
    description:
      'Iheb Jlassi - final-year Software Architecture Engineering student at ESPRIT. Building full-stack, real-time, DevOps, and AI-powered systems with a backend-first mindset.',
    keywords: 'Iheb Jlassi, Software Architecture, Full-stack, Backend, DevOps, AI, Microservices, Next.js, React, TypeScript, Python, Java, Spring Boot, NestJS, Docker, Kubernetes, Tunisia, ESPRIT',
    type: 'website'
  };

  return (
    <>
      <title>{meta.title}</title>
      <meta name='viewport' content='width=device-width, initial-scale=1' />
      <meta name='robots' content='follow, index' />
      <meta content={meta.description} name='description' />
      <meta name='keywords' content={meta.keywords} />
      <meta property='og:url' content={`https://ihebjlassi.vercel.app${pathname}`} />
      <link rel='canonical' href={`https://ihebjlassi.vercel.app${pathname}`} />
      <link rel='me' href='mailto:iheb.jlassi@esprit.tn' />
      <meta property='og:type' content={meta.type} />
      <meta property='og:site_name' content='Iheb Jlassi' />
      <meta property='og:description' content={meta.description} />
      <meta property='og:title' content={meta.title} />
      <meta name='twitter:card' content='summary_large_image' />
      <meta name='twitter:site' content='@ihebjlassi' />
      <meta name='twitter:title' content={meta.title} />
      <meta name='twitter:description' content={meta.description} />
    </>
  )
}

export default Head;
