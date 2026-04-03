import React from 'react'
import { Link } from 'react-router-dom'

import Navbar from '../Components/Navbar'
import FAQAccordion from '../Components/Faq accordion'

const Faqs = () => {
  return (
    <div>

        <Navbar/>

        {/* HERO */}

          <div className='w-full flex  justify-center text-center text-[clamp(2rem,4vw,4rem)] font-jakarta font-bold whitespace-pre-line text-secondary  items-center flex-col pt-20'>{`FAQs`}
          <p className="text-secondary text-center whitespace-pre-line text-[clamp(1rem,2vw,2rem)]">
              {`Everything You Need to know`}
          </p>
          </div>


      <div className='mt-8'>
        <svg width="100%" height="60" viewBox="0 0 280 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path
              d="M 0 30 Q 70 10, 140 30 T 280 20"
                stroke="#90EE90"
                strokeWidth="2"
                fill="none"
                vectorEffect="non-scaling-stroke"/>
        </svg>
      </div>

    {/* CONTENT */}

    <div className='w-[80vw] h-auto  bg-gray-100 rounded-2xl drop-shadow-lg shadow-md mx-auto mt-4'>
        <FAQAccordion/>

      <div className='justify-self-center mt-4 flex flex-col items-center justify-center' ><span className='font-jakarta text-secondary font-semibold text-[22px]'>Still Have a Question ?</span>
        <Link to={"/contact#form"} ><button className='font-inter text-[20px] text-secondary underline underline-offset-4'>Contact Us</button></Link>
      </div>  
      


    </div>


  

   








    </div>
  )
}

export default Faqs
