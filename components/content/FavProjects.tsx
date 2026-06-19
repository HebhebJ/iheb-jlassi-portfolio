'use client';

import { useState } from 'react';
import Link from 'next/link';
import AnimationContainer from '../utils/AnimationContainer';
import { projects } from '../data/projects';

const categories = ['All', 'AI & Agents', 'Real-time', 'Architecture', 'Web'];

const FavProjects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <AnimationContainer customClassName='w-full mb-16'>

      <h2 className='font-bold text-2xl tracking-tight mb-4 text-white text-center lg:text-start'>
        Featured Projects
      </h2>

      <p className='text-base text-gray-400 mb-6 text-center lg:text-start'>
        A curated selection of builds across AI, real-time systems, architecture, and web — filtered by domain.
      </p>

      {/* Category Pills */}
      <div className='flex flex-wrap gap-3 mb-8 justify-center lg:justify-start'>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`
              px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border
              ${activeCategory === cat
                ? 'bg-white text-black border-white shadow-[0_0_20px_rgba(255,255,255,0.15)]'
                : 'bg-transparent text-gray-400 border-gray-700 hover:border-gray-500 hover:text-gray-200'
              }
            `}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
        {filtered.map((project) => (
          <AnimationContainer key={project.slug} customClassName='w-full'>
            <Link href={`/project/${project.slug}`} className='group block'>
              <div
                className={`
                  relative rounded-2xl border border-gray-800 bg-[#0a0a0a] p-6
                  hover:border-gray-600 transition-all duration-500
                  hover:shadow-[0_0_40px_rgba(255,255,255,0.04)]
                  overflow-hidden
                `}
              >
                {/* Gradient glow on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                <div className='relative z-10'>
                  <div className='flex items-start justify-between mb-3'>
                    <h3 className='text-xl font-bold text-white group-hover:text-gray-100 transition-colors'>
                      {project.title}
                    </h3>
                    <span className='text-xs font-semibold px-2 py-1 rounded-full border border-gray-700 text-white bg-gray-900/50'>
                      {project.category}
                    </span>
                  </div>

                  <p className='text-sm text-gray-400 mb-4 leading-relaxed'>
                    {project.shortDes}
                  </p>

                  {/* Tags */}
                  <div className='flex flex-wrap gap-2 mb-5'>
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className='text-xs px-2.5 py-1 rounded-md bg-gray-800/80 text-gray-300 border border-gray-700/50'
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className='flex items-center gap-2 text-sm text-gray-500 group-hover:text-gray-300 transition-colors'>
                    <span>View details</span>
                    <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><path d='M5 12h14'/><path d='m12 5 7 7-7 7'/></svg>
                  </div>
                </div>
              </div>
            </Link>
          </AnimationContainer>
        ))}
      </div>

    </AnimationContainer>
  );
}

export default FavProjects;
