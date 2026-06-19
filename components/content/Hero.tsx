import Image from 'next/image';
import AnimationContainer from '../utils/AnimationContainer';

const Hero = () => {
  return (
    <div className='w-full flex justify-between flex-col-reverse lg:flex-row items-center'>

      <AnimationContainer customClassName='flex flex-col items-center justify-between lg:items-start p-0 lg:pr-8'>

        <h1 className='font-bold text-3xl lg:text-5xl text-center lg:text-start tracking-tight mb-3 text-white mx-auto lg:mx-0'>
          Iheb Jlassi
        </h1>

        <h2 className='flex items-center gap-2 text-1xl lg:text-1xl text-gray-200 mb-8 mx-auto lg:mx-0'>

          <span className='font-semibold'>Final-Year</span>Software Architecture Engineering Student

        </h2>

      </AnimationContainer>

      <AnimationContainer customClassName='w-[80px] sm:w-[276px] relative mb-6 lg:mb-0 lg:mt-16'>
        <Image
          alt='Iheb Jlassi'
          height={176}
          width={176}
          src='/iheb.jpg'
          sizes='60vw'
          priority
          className='rounded-[25px] w-full transition-all duration-500 hover:grayscale hover:contrast-125'
        />
      </AnimationContainer>

    </div>
  )
}

export default Hero;
