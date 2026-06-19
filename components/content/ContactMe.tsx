import AnimationContainer from '../utils/AnimationContainer';

const ContactMe = () => {
  return (
    <AnimationContainer customClassName='w-full'>

      <h2 className='font-bold text-2xl md:text-2xl tracking-tight mb-8 text-white text-center lg:text-start' id='contact'>
        Contact me
      </h2>

      <div className='w-full flex justify-between items-center flex-col mx-auto max-w-screen-xl'>

        <div className='w-full flex justify-between items-center flex-col lg:flex-row gap-6'>

          <a href='mailto:iheb.jlassi@esprit.tn' className='w-full'>
            <div className='w-full rounded border border-gray-800 hover:border-gray-700 bg-[#080809] p-4 shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] sm:p-6 transition ease'>
              <h6 className='font-bold text-1xl tracking-tight text-white text-start'>
                Email
              </h6>
              <p className='text-base mt-2 text-gray-400'>
                iheb.jlassi@esprit.tn
              </p>
            </div>
          </a>

          <a href='tel:+21621474246' className='w-full'>
            <div className='w-full rounded border border-gray-800 hover:border-gray-700 bg-[#080809] p-4 shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] sm:p-6 transition ease'>
              <h6 className='font-bold text-1xl tracking-tight text-white text-start'>
                Phone
              </h6>
              <p className='text-base mt-2 text-gray-400'>
                +216 21 474 246
              </p>
            </div>
          </a>

          <a href='https://www.linkedin.com/in/iheb-jlassi-0763412b7/' target='_blank' rel='noreferrer' className='w-full'>
            <div className='w-full rounded border border-gray-800 hover:border-gray-700 bg-[#080809] p-4 shadow-sm hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] sm:p-6 transition ease'>
              <h6 className='font-bold text-1xl tracking-tight text-white text-start'>
                LinkedIn
              </h6>
              <p className='text-base mt-2 text-gray-400'>
                linkedin.com/in/iheb-jlassi-0763412b7
              </p>
            </div>
          </a>

        </div>

      </div>

    </AnimationContainer>
  )
}

export default ContactMe;
