import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from "../assets/logo/Sentinel_White_logo.png"
import profile from "../assets/Icons/SignUp_Icon.png"


import { FaRegCommentDots } from 'react-icons/fa'



const Navbar = () => {

    const [open,setOpen] = useState(false)

  return (
    <nav className='flex flex-col w-full justify-center fixed z-50'>

      <div>

        <div className='mt-2 w-[95vw] min-h-[8vh] mx-auto bg-secondary rounded-md grid grid-cols-[3fr_1fr_1fr] md:h-14 md:w-[80vw] md:grid-cols-[2fr_4fr_2fr] '>

          {/* LOGO */}
          <div className=' flex justify-start items-center pl-2'><img src={logo} className='h-10' alt="" /></div>

          <div className='hidden lg:flex'>
            <ul className='flex gap-10 items-center text-white font-inter'>
            <Link to={"/"}><li className='NavHover'>Home</li></Link>
            <Link to={"/products"}><li className='NavHover'>Products</li></Link>
            <Link to={"/usecases"}><li className='NavHover'>UseCase</li></Link>
            <Link to={"/knowus"}><li className='NavHover'>KnowUs</li></Link>
            <Link to={"/contact"}><li className='NavHover'>Contact Us</li></Link>
            </ul>
          </div>

          {/* Menu Button */}
          <div className='flex justify-center items-center lg:hidden'>
            <button className='flex flex-col gap-1.5 justify-center items-center' onClick={()=> setOpen(!open)}>
              <span className='w-6 h-1 bg-white'></span>
              <span className='w-6 h-1 bg-white'></span>
              <span className='w-6 h-1 bg-white'></span>
            </button>
          </div>

          {/* FAQs */}
          <div className='flex items-center justify-center md:justify-end md:pr-10 text-white'>
              <Link to={"/Faq"} className='flex items-center gap-2'><span className='hidden md:block'>FAQs </span><span className='text-[32px] md:text-[22px] justify-self-center'><FaRegCommentDots/></span> </Link>
          </div>

          </div>

          {/* Menu DropDown */}
          <div className = {`md:hidden overflow-hidden w-[92vw] bg-secondary justify-self-center rounded-b-xl text-white transition-[max-height,opacity,transform] ease-out duration-400 ${open ? "max-h-[180vh]" : "max-h-0" }`} >
            <ul className='ml-8 pb-2  flex flex-col gap-2'>
              <Link to="/"><li>Home</li></Link>
              <Link to="/Products"><li>Products</li></Link>
              <Link to="/UseCases"><li>Use Cases</li></Link>
              <Link to="/KnowUs"><li>Know us</li></Link>
              <Link to="/Contact"><li>Contact us</li></Link>
            </ul>
          </div>
        </div>
    </nav>

    
  )
}

export default Navbar
