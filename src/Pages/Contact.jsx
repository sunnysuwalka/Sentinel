import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

import Navbar from '../Components/Navbar.jsx'

import colOneImg from "../assets/images/Outdoor_ camera.png"
import colTwoImg from "../assets/images/Camera_on_table.png"
import colThreeImg from "../assets/images/Bell_pressing.jpg"
import colFourImg from "../assets/images/Home_hero_img - Copy.jpg"

import BgImg from "../assets/images/home_hero_img.jpg"
import GoogleLogo from "../assets/logo/google logo.png" 
import AppleLogo from "../assets/logo/Apple_logo.png"
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import Footer from '../Components/Footer.jsx'

const Contact = () => {

  const [city, setCity] = useState("");
  const [showPassword,SetshowPassword] = useState(false)

  const location = useLocation();

  useEffect(()=>{
    if (location.hash){
      const element = document.querySelector(location.hash);
      if(element) {
        element.scrollIntoView({behavior: "smooth"})
      }
    }
},[location])

  return (
    <>
      <Navbar />

      <main className='pt-28'>

        <div className="columns-2 gap-4 space-y-4">
          <div className="break-inside-avoid mb-4">
            <img src={colOneImg} className="w-full rounded-r-lg" alt="" />
          </div>
          <div className="break-inside-avoid mb-4">
            <img src={colTwoImg} className="w-full rounded-r-lg" alt="" />
          </div>
          <div className="break-inside-avoid mb-4">
            <img src={colThreeImg} className="w-full rounded-l-lg" alt="" />
          </div>
          <div className="break-inside-avoid mb-4">
            <img src={colFourImg} className="w-full rounded-l-lg" alt="" />
          </div>
        </div>

        
        <main className='mt-10 justify-self-center scroll-m-36' id='form'>
            <div className='w-[80vw] bg-secondary md:h-auto py-6 md:w-[30vw] rounded-2xl '>
              <div className='md:w-[50%] justify-self-center'>
                      <div className='text-[clamp(2rem,3vw,3rem)]  text-white font-semibold '>Contact Us</div>
                      <div className='h-1 bg-white ' ></div>
              </div>
              <form action="GET" className='flex flex-col gap-4 items-center mt-6 text-white font-inter'>

                <input type="text" name="name" id="" placeholder='Full Name' className='bg-transparent w-[80%] p-2 focus:outline-none border border-gray-700 ' />
                <input type="tel" name="name" id="" placeholder='Phone no.' className='bg-transparent w-[80%] p-2 focus:outline-none  border border-gray-700 ' />
          

                <div className=' w-[80%] flex items-center border h-10 border-gray-700'>
                  <select name="subject" id="" className='bg-transparent focus:outline-none w-full p-1 scrollbar-hide'>
                    <option value="" selected disabled>Purpose</option>
                    <option value="">Product Inquiry</option>
                    <option value="">Installatoin Support</option>
                    <option value="">Partnership</option>
                    <option value="">General</option>
                  </select>
                </div>

                <div className='w-[80%] border border-gray-700 rounded-lg '>
                  <textarea placeholder="Type your message..." className="bg-transparent w-full p-2 h-20 focus:outline-non resize-none scrollbar-none"/>
                </div>

                <button className=' md:w-[30%] border border-gray-700 p-2 rounded-md'>Submit</button>
              </form>
            </div>
           </main> 
        



      </main>

      <Footer/>

    </>
  )
}

export default Contact
