import AnimationContainer from '../utils/AnimationContainer';

const AboutMe = () => {
  return (
    <AnimationContainer customClassName='w-full mb-16'>

      <h2 className='font-bold text-2xl tracking-tight mb-8 text-white text-center lg:text-start'>
        About me
      </h2>

      <p className='text-base text-gray-400'>
        I am a final-year (5th-year terminal) Software Architecture Engineering student at ESPRIT, focused on building structured, reliable, and scalable systems. I work across full-stack development with a backend-first mindset, especially around microservices, DevOps, real-time systems, and applied AI.
      </p>

      <p className='text-base text-gray-400 mt-4'>
        My recent work includes deployed commercial websites, AI agent systems, real-time applications, and cloud-native platforms using TypeScript, Python, Java, Spring Boot, Next.js, Angular, Docker, Kubernetes, PostgreSQL, MongoDB, and MySQL.
      </p>

    </AnimationContainer>
  )
}

export default AboutMe;
