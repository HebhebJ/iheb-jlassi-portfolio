import AnimationContainer from '../utils/AnimationContainer';

const myWorkProcess = [
  {
    id: '1',
    title: 'Research & Discovery',
    des: 'I start by deeply understanding the problem space — reading docs, exploring existing solutions, and defining clear requirements and constraints before writing any code.',
    delay: 0.3
  },
  {
    id: '2',
    title: 'Architecture Design',
    des: 'I sketch the system architecture first: service boundaries, data flow, API contracts, and technology choices. A solid foundation prevents painful refactors later.',
    delay: 0.4
  },
  {
    id: '3',
    title: 'Build & Iterate',
    des: 'I implement features in small, testable increments. Backend-first, then frontend integration. Clean code, strong typing, and meaningful commits from day one.',
    delay: 0.5
  },
  {
    id: '4',
    title: 'Test & Validate',
    des: 'I test at multiple levels — unit tests, integration tests, and manual validation. I also benchmark performance and verify edge cases before calling a feature done.',
    delay: 0.6
  },
  {
    id: '5',
    title: 'Deploy & Monitor',
    des: 'I containerize with Docker, set up CI/CD pipelines, and deploy to Kubernetes or cloud. Logging, metrics, and tracing are not afterthoughts — they are part of the build.',
    delay: 0.7
  },
  {
    id: '6',
    title: 'Optimize & Scale',
    des: 'Post-deployment, I monitor for bottlenecks, optimize queries, tune resource limits, and iterate based on real usage patterns. The goal is sustainable growth.',
    delay: 0.8
  },
];

const ProcessWork = () => {
  return (
    <AnimationContainer customClassName='w-full mb-4'>

      <h2 className='font-bold text-2xl md:text-2xl tracking-tight mb-12 text-white text-start'>
        How I build
      </h2>

      <div className='grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8 mx-auto'>
        {
          myWorkProcess.map(({ id, title, des, delay }) => (
            <AnimationContainer
              key={id}
              customClassName='rounded border border-gray-800 hover:border-gray-700 bg-[#080809] p-4 shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] sm:p-6 transition ease'
              customDelay={delay}
            >

              <div className='flex items-center gap-3 mb-3'>
                <span className='text-xs font-bold text-gray-500 bg-gray-800 px-2 py-1 rounded'>
                  {id.padStart(2, '0')}
                </span>
                <h3 className='font-bold text-1xl tracking-tight text-white text-start'>
                  {title}
                </h3>
              </div>

              <p className='mt-2 text-base text-gray-400'>
                {des}
              </p>

            </AnimationContainer>
          ))
        }
      </div>

    </AnimationContainer>
  )
}

export default ProcessWork;
