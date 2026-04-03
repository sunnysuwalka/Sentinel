import React from 'react'
import { useState } from 'react'

import Navbar from '../Components/Navbar'

import BgImg from "../assets/images/home_hero_img.jpg"
import GoogleLogo from "../assets/logo/google logo.png" 
import AppleLogo from "../assets/logo/Apple_logo.png"
import { FaEye, FaEyeSlash } from 'react-icons/fa'

const Login = () => {

  const [showPassword,SetshowPassword] = useState(false)

  return (

<>

    <Navbar/>

<div>
    <img src={BgImg} alt=""  className='w-full h-[100vh] absolute top-0 left-0 z-0'/>
</div>

<main className='md:pt-28 justify-self-center z-10 absolute'>
    <div className='bg-secondary md:h-auto py-6 md:w-[30vw] md:rounded-2xl'>
      <div className='md:w-[30%] justify-self-center'>
              <div className='text-[clamp(2rem,3vw,3rem)]  text-white font-semibold '>Login</div>
              <div className='h-1 bg-white ' ></div>
      </div>
      <form action="GET" className='flex flex-col gap-4 items-center mt-6'>
        <input type="text" name="Username" id="" placeholder='Username or Phone no.' className='bg-transparent w-[60%] p-2 focus:outline-none text-white border border-gray-700 ' />
        <div className='md:w-[60%] flex items-center border border-gray-700 text-white'>
          <input type={showPassword ? "text" : "password"} name="password" id="" placeholder='Enter Password' className='bg-transparent p-2 focus:outline-none text-white ' />
          <span onClick={()=>SetshowPassword(!showPassword)}>{showPassword ? <FaEyeSlash/> : <FaEye/>}</span>
        </div>
        <div className='md:w-[60%] flex justify-between'>
            <button className='text-gray-400 text-[12px] '>Forgot Password?</button>
            <button className='text-gray-400 text-[12px] '>Create Account</button>
        </div>
        <button className='text-white md:w-[30%] border border-gray-700 p-2 rounded-md'>Login</button>
        <span className='text-gray-400 text-[12px]'>or continue with</span>
        <div className='md:w-[60%] flex justify-center gap-16'>
            <button className=' h-full rounded-md py-1 gap-4'><img src={GoogleLogo} className='h-[40px]' alt="" /></button>
            <button className=' h-full rounded-md py-1 gap-4'><img src={AppleLogo} className='h-[40px]' alt="" /></button>
        </div>
      </form>
    </div>
   </main> 
</>    
  )
}

export default Login
