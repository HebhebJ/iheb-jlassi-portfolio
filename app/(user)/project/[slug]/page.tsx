import Link from 'next/link';
import { notFound } from 'next/navigation';
import { projects, getProjectBySlug } from '@/components/data/projects';
import AnimationContainer from '@/components/utils/AnimationContainer';
import SectionContainer from '@/components/utils/SectionContainer';
import ExternalLink from '@/components/ui/ExternalLink';
import ScreenshotGallery from '@/components/ui/ScreenshotGallery';

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};
  return {
    title: `${project.title} — Iheb Jlassi`,
    description: project.shortDes,
  };
}

const ProjectPage = ({ params }: { params: { slug: string } }) => {
  const project = getProjectBySlug(params.slug);
  if (!project) return notFound();
  const overviewBullets = (project.summaryPoints ?? project.results).slice(0, 3);

  return (
    <SectionContainer>
      <AnimationContainer customClassName='w-full pt-20 md:pt-20 mb-8'>
        {/* Header */}
        <div className='flex flex-wrap items-start justify-between gap-4 mb-4'>
          <h1 className='font-bold text-3xl lg:text-4xl text-white tracking-tight'>
            {project.title}
          </h1>
          <span className='text-xs font-semibold px-3 py-1.5 rounded-full border border-gray-700 text-white bg-gray-900/50 mt-2'>
            {project.category}
          </span>
        </div>

        <p className='text-sm md:text-base text-gray-400 leading-relaxed mb-5'>
          {project.shortDes}
        </p>

        <ul className='grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-6'>
          {overviewBullets.map((item) => (
            <li key={item} className='flex items-start gap-2 text-xs md:text-sm text-gray-300 leading-relaxed'>
              <span className='mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-500' />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        {/* Links */}
        <div className='flex flex-wrap items-center gap-3'>
          {project.showSource !== false && (
            <ExternalLink
              href={project.repo}
              customClassName='inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-black font-medium text-sm hover:bg-gray-200 transition-colors'
            >
              <svg xmlns='http://www.w3.org/2000/svg' fill='currentColor' width='18' height='18' viewBox='0 0 24 24'><path fill='currentColor' d='M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z' /></svg>
              Source Code
            </ExternalLink>
          )}
          {project.link !== project.repo ? (
            <ExternalLink
              href={project.link}
              customClassName={`inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm transition-colors ${
                project.showSource === false
                  ? 'bg-white text-black hover:bg-gray-200'
                  : 'border border-gray-700 text-gray-300 hover:border-gray-500 hover:text-white'
              }`}
            >
              <svg fill='currentColor' width='18' height='18' xmlns='http://www.w3.org/2000/svg' fillRule='evenodd' clipRule='evenodd'><path fill='currentColor' d='M12 0c6.623 0 12 5.377 12 12s-5.377 12-12 12-12-5.377-12-12 5.377-12 12-12m2.557 16h-5.115c.546 2.46 1.441 4.114 2.558 5.744 1.194-1.741 2.041-3.41 2.557-5.744m-7.157 0h-4.567c1.236 2.825 3.704 4.972 6.755 5.716-1.048-1.733-1.783-3.658-2.188-5.716m13.767 0h-4.567c-.391 1.988-1.095 3.887-2.175 5.694 3.012-.763 5.517-2.895 6.742-5.694m-14.005-6h-4.962c-.267 1.313-.267 2.685 0 4h4.915c-.119-1.329-.101-2.672.047-4m7.661 0h-5.647c-.165 1.326-.185 2.672-.053 4h5.753c.133-1.328.111-2.673-.053-4m6.977 0h-4.963c.148 1.328.166 2.671.048 4h4.915c.26-1.285.273-2.648 0-4m-12.156-7.729c-3.077.732-5.567 2.886-6.811 5.729h4.653c.435-2.042 1.178-3.985 2.158-5.729m2.355-.048c-1.089 1.77-1.91 3.453-2.463 5.777h4.927c-.534-2.246-1.337-3.948-2.464-5.777m2.368.069c1.013 1.812 1.733 3.76 2.146 5.708h4.654c-1.232-2.816-3.762-4.958-6.8-5.708' /></svg>
              {project.showSource === false ? 'Live Site' : 'Live Demo'}
            </ExternalLink>
          ) : (
            <span className='inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-800 text-gray-600 font-medium text-sm cursor-not-allowed'>
              <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><rect x='3' y='11' width='18' height='11' rx='2' ry='2'/><path d='M7 11V7a5 5 0 0 1 10 0v4'/></svg>
              No Live Demo
            </span>
          )}
          {project.resources?.map((resource) => (
            <ExternalLink
              key={resource.href}
              href={resource.href}
              customClassName='inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-700 text-gray-300 font-medium text-sm hover:border-gray-500 hover:text-white transition-colors'
            >
              <svg xmlns='http://www.w3.org/2000/svg' width='17' height='17' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z'/><path d='M14 2v6h6'/><path d='M16 13H8'/><path d='M16 17H8'/><path d='M10 9H8'/></svg>
              {resource.label}
            </ExternalLink>
          ))}
          <Link
            href='/#projects'
            className='inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-800 text-gray-400 font-medium text-sm hover:border-gray-600 hover:text-white transition-colors'
          >
            <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><path d='m15 18-6-6 6-6'/></svg>
            Projects
          </Link>
        </div>
      </AnimationContainer>

      <AnimationContainer customClassName='w-full mb-10'>
        <ScreenshotGallery images={project.screenshots} title={project.title} />
      </AnimationContainer>

      {/* Highlights */}
      <AnimationContainer customClassName='w-full mb-10'>
        <h2 className='font-bold text-xl tracking-tight mb-5 text-white'>Highlights</h2>
        <ul className='space-y-3'>
          {project.highlights.map((h, i) => (
            <li key={i} className='flex gap-3 text-gray-400 text-sm leading-relaxed'>
              <span className='mt-1 min-w-[6px] h-[6px] rounded-full bg-gray-600' />
              {h}
            </li>
          ))}
        </ul>
      </AnimationContainer>

      {/* Tech Stack */}
      <AnimationContainer customClassName='w-full mb-10'>
        <h2 className='font-bold text-xl tracking-tight mb-5 text-white'>Tech Stack</h2>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
          {project.stack.map((s, i) => (
            <div
              key={i}
              className='rounded-lg border border-gray-800 bg-[#080809] p-4 hover:border-gray-700 transition-colors'
            >
              <span className='text-xs font-semibold text-gray-500 uppercase tracking-wider'>{s.area}</span>
              <p className='text-sm text-gray-300 mt-1'>{s.techs}</p>
            </div>
          ))}
        </div>
      </AnimationContainer>

      {/* Results */}
      <AnimationContainer customClassName='w-full mb-10'>
        <h2 className='font-bold text-xl tracking-tight mb-5 text-white'>Key Results</h2>
        <div className='space-y-3'>
          {project.results.map((r, i) => (
            <div
              key={i}
              className='flex gap-3 items-start rounded-lg border border-gray-800 bg-[#080809] p-4'
            >
              <span className='mt-0.5 text-emerald-400 text-lg'>✓</span>
              <p className='text-sm text-gray-300 leading-relaxed'>{r}</p>
            </div>
          ))}
        </div>
      </AnimationContainer>
    </SectionContainer>
  );
};

export default ProjectPage;
