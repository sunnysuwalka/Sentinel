import React from 'react'
import { Link } from 'react-router-dom'

import logo from "../assets/logo/Sentinel_Black_logo.png"
import privacyIcon from "../assets/Icons/Privacy black.png"
import connectedSystemIcon from "../assets/Icons/connected system black.png"
import simplesystemIcon from "../assets/Icons/simple setup black.png"

import webIcon from "../assets/Icons/Black_Web_icon.png"
import dealIcon from "../assets/Icons/Handshake_icon.png"


const Footer = () => {
  return (
    <div className='mt-8 flex flex-col justify-center'>
      <svg width="100%" height="60" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 60" preserveAspectRatio="none">
        <path d="M 0 50 Q 200 5, 400 50"
          stroke="#90EE90"
          stroke-width="4"
          fill="none"
          stroke-linecap="round"
          vector-effect="non-scaling-stroke" />
      </svg>

      <img src={logo} className='h-14 self-center' alt="" />

    <div className='md:w-[80vw] mx-auto'>

      <div>
        <div className='grid grid-cols-2 mt-4'>

          <div className='pl-2'>
            <ul>
              <Link to={"/"}><li>Home</li></Link>
              <Link to={"/products"}><li>Products</li></Link>
              <Link to={"/usecases"}><li>Where it is used</li></Link>
              <Link to={"/knowus"}><li>About Sentinel</li></Link>
            </ul>
          </div>

          <div className='felx flex-col justify-self-end text-right pr-2'>
            <ul>
              <Link to={"/products#cameras"}><li>Smart Cameras</li></Link>
              <Link to={"/products#sensors"}><li>Smart Sensors</li></Link>
              <Link to={"/products#accessories"}><li>Alerts & Controls</li></Link>
            </ul>
          </div>

        </div>

      </div>

      <div className='grid grid-cols-3 justify-items-center mt-8'>
        <div className='flex flex-col items-center'>
          <img src={privacyIcon} className='h-16' alt="" />
          <p>Privacy</p>
        </div>

        <div className='flex flex-col items-center'>
          <img src={connectedSystemIcon} className='h-16 ' alt="" />
          <p>One EcoSystem</p>
        </div>

        <div className='flex flex-col items-center'>
          <img src={simplesystemIcon} className='h-16' alt="" />
          <p>Easy Setup</p>
        </div>
      </div>

      <div className='grid grid-cols-2 place-items-center ml-3 mt-5'>
        <div><img src={webIcon} alt="" className='h-4 inline-block' /><span className='px-1'>hello@sentinelsecurity.in</span></div>
        <div><img src={dealIcon} alt="" className='h-4 inline-block' /> <span className='px-1'>Become a Dealer</span> </div>
      </div>

      <div className='text-center mt-6'>
        <span className='text-gray-400'>&copy; 2026 sentinel</span> <span className='text-gray-400'>•</span> <span className='text-gray-400'>All Rights Reserved</span>
        <p className='text-gray-400'>Terms & Conditions Applied</p>
      </div>

    </div>

    </div>
  )
}

export default Footer
