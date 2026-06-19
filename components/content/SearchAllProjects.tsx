'use client';

import { useState } from 'react';
import Link from 'next/link';
import AnimationContainer from '../utils/AnimationContainer';
import { projects } from '../data/projects';

const SearchAllProjects = () => {
  const [projectSearch, setProjectSearch] = useState<string>('');

  const resultSearch = projects.filter((project) =>
    project.category.toLowerCase().includes(projectSearch.toLowerCase()) ||
    project.title.toLowerCase().includes(projectSearch.toLowerCase()) ||
    project.tags.some((tag) => tag.toLowerCase().includes(projectSearch.toLowerCase()))
  );

  return (
    <>
      <AnimationContainer customClassName='w-full group flex flex-col justify-center items-center mb-8'>

        <div className='w-full flex items-center lg:w-3/6 h-12 rounded shadow-lg bg-black border border-gray-800 group-hover:border-gray-500 transition-all ease'>

          <div className='grid place-items-center h-full w-12 text-gray-500'>
            <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
              <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='1' d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' />
            </svg>
          </div>

          <input
            className='peer h-full w-full outline-none rounded text-sm text-white bg-black px-2 group-hover:border-gray-500 transition-all ease'
            type='text'
            id='search'
            placeholder='Languages, frameworks, libraries, etc...'
            onChange={(e) => setProjectSearch(e.target.value)} />
        </div>

      </AnimationContainer>

      <article className='w-full flex justify-center items-center content-center flex-wrap gap-6 mx-auto'>
        {resultSearch.map((project) => (
          <Link
            key={project.slug}
            href={`/project/${project.slug}`}
            className='w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] group'
          >
            <AnimationContainer customClassName='w-full h-full'>
              <div className='h-full flex flex-col justify-center rounded border border-gray-800 hover:border-gray-600 bg-[#080809] shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-5 transition-all ease'>
                <div className='flex items-start justify-between gap-3 mb-3'>
                  <h3 className='text-lg font-bold text-white group-hover:text-gray-100 transition-colors'>
                    {project.title}
                  </h3>
                  <span className='text-xs font-semibold px-2 py-1 rounded-full border border-gray-700 text-white bg-gray-900/50 shrink-0'>
                    {project.category}
                  </span>
                </div>

                <p className='text-sm text-gray-400 mb-4 flex-grow'>
                  {project.shortDes}
                </p>

                <div className='flex flex-wrap gap-2 mb-4'>
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className='text-xs px-2 py-1 rounded-md bg-gray-800/80 text-gray-300 border border-gray-700/50'
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className='flex items-center gap-2 text-sm text-gray-500 group-hover:text-gray-300 transition-colors'>
                  <span>View details</span>
                  <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><path d='M5 12h14'/><path d='m12 5 7 7-7 7'/></svg>
                </div>
              </div>
            </AnimationContainer>
          </Link>
        ))}
      </article>
    </>
  )
}

export default SearchAllProjects;
