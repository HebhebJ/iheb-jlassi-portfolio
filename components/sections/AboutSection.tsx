import CurrentTimeLineExp, { calculateDuration } from '../content/CurrentTimeLineExp';
import AnimationContainer from '../utils/AnimationContainer';
import SectionContainer from '../utils/SectionContainer';
import ShowSkills from '../utils/ShowSkills';
import TitleSectionPageContainer from '../utils/TitleSectionPageContainer';
import ProcessWork from '../content/ProcessWork';
import { skills } from '../utils/mySkills';

const AboutSection = () => {
  return (
    <SectionContainer>

      <div className='w-full flex flex-col gap-6'>

        <TitleSectionPageContainer title='About me' />

        <AnimationContainer customClassName='w-full flex flex-col gap-5 mb-8'>

          <p className='text-base text-gray-400'>
            I am a final-year (5th-year terminal) Software Architecture Engineering student at ESPRIT, focused on building structured, reliable, and scalable systems. I work across full-stack development with a backend-first mindset, especially around microservices, DevOps, real-time systems, and applied AI.
          </p>

          <p className='text-base text-gray-400'>
            My recent work includes deployed commercial websites, AI agent systems, real-time applications, and cloud-native platforms using TypeScript, Python, Java, Spring Boot, Next.js, Angular, Docker, Kubernetes, PostgreSQL, MongoDB, and MySQL.
          </p>

          <p className='text-base text-gray-400'>
            In addition to my regular work, I also build my own projects — from design and development to deployment — creating useful software that solves real problems or gives inspiration to others.
          </p>

        </AnimationContainer>

        <CurrentTimeLineExp />

        <AnimationContainer customClassName='w-full flex flex-col gap-5 mb-8'>

          <h2 className='font-bold text-2xl md:text-2xl tracking-tight mb-2 text-white text-start'>Skills</h2>

          <p className='text-base text-gray-400'>
            A look at all the programming languages, libraries, and tools I've worked with. I started programming about +{calculateDuration('2021-01-01', false)} ago and have tried a wide range of technology stacks, both Backend and Frontend.
          </p>

          <p className='text-base text-gray-400'>
            Even though the scope of software development is wide, I am very interested and focused on backend systems, DevOps, and applied AI.
          </p>

          <div className='flex flex-col items-start gap-3 mt-3'>

            {
              skills.map(({ title, techs }) => (
                <div key={title}>

                  <h3 className='font-bold text-1xl md:text-1xl tracking-tight mb-5 text-white text-start'>{title}</h3>

                  <AnimationContainer customClassName='flex items-center flex-wrap gap-3 mb-5'>
                    <ShowSkills skills={techs} />
                  </AnimationContainer>

                </div>
              ))
            }

          </div>

        </AnimationContainer>

        <ProcessWork />

      </div>

    </SectionContainer>
  )
}

export default AboutSection;
