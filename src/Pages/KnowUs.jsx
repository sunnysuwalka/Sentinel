import React from 'react'
import Navbar from '../Components/Navbar.jsx'
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import UseInView from '../Hooks/UseInView.jsx'

import privacy from "../assets/Icons/privacy.png"
import simpleSetup from "../assets/Icons/simple setup.png"
import connectedSystem from "../assets/Icons/connected system.png"
import designed from "../assets/Icons/designed.png"

import EcosystemSnap from "../assets/images/Ecosystem_snapshot.png"
import Footer from '../Components/Footer.jsx'

const words = [
  "Security",
  "AI Motion Detection",
  "Real-Time Alerts",
  "Relief",
  "Instant App Control",
  "Peace of Mind",
  "Smart Protection",
];

const About = () => {

  const [index, setIndex] = useState(0);
const [animate, setAnimate] = useState(true);

useEffect(() => {
  const timer = setInterval(() => {
    setAnimate(false);

    setTimeout(() => {
      setIndex((i) => (i + 1) % words.length);
      setAnimate(true);
    }, 200);

  }, 2000);

  return () => clearInterval(timer);
}, []);

  const [loaded,setLoaded] = useState(false);
  useEffect(()=>{
    setLoaded(true)
  },[])

  const [ref1,isVisible1] = UseInView();
  const [ref2,isVisible2] = UseInView();

  return (
    <>
      <Navbar />

      <main className='pt-28'>
      <section>
        <div className={`w-full flex  justify-center text-center text-[clamp(2rem,4vw,4rem)] font-jakarta font-bold whitespace-pre-line transition-all duration-1000 ease-out  ${loaded?"opacity-100 translate-y-0":"opacity-0 translate-y-10"}`}>{`Security Designed
         Around Everyday Living`}</div>

        <div className='mt-8'>
          <svg width="100%" height="60" viewBox="0 0 280 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path
              className='wave-path'
              d="M 0 30 Q 70 10, 140 30 T 280 20"
              stroke="#90EE90"
              strokeWidth="2"
              fill="none"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      </section>

    <section>
  <div className=" text-center mt-4 overflow-hidden">

    <p className="font-inter text-[clamp(2rem,3vw,3rem)] leading-tight italic">

      Sentinel is a Ecosystem That provides you —{" "}

      <span
        className={`block text-[#90EE90] transition-all duration-500
        ${animate ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}
        `}
      >
        {words[index]}
      </span>

    </p>

  </div>
</section>


      <section>
        <div className='grid grid-cols-1  mt-8'>
          <p className='font-inter text-[clamp(2rem,3vw,3rem)] justify-self-center m-4 font-bold md:font-jakarta text-secondary'>What Sets us Apart</p>

            {/* Boxes */}

          <div ref={ref1} className='flex overflow-scroll overflow-y-hidden pl-20 pr-20 gap-8 snap-x snap-mandatory scrollbar-none mt-4'>

            <div className={`w-60 h-44 text-white font-inter text-[clamp(1.6rem,5vw,4rem)] md:text-[clamp(1rem,2vw,2rem)] text-center rounded-3xl shrink-0 snap-center flex flex-col justify-center items-center transition-all duration-1000 ease-out ${isVisible1?"translate-y-0":"translate-y-8"}`}
             style={{
              background: 'linear-gradient(to bottom, rgb(13, 27, 42), rgba(26, 38, 51, 0.9))'
            }}>
              <img className='h-14 w-auto' src={privacy} alt="" />
              Privacy-first by design
            </div>

            <div className={`w-60 h-44 text-white font-inter text-[clamp(1.6rem,5vw,4rem)] md:text-[clamp(1rem,2vw,2rem)] text-center rounded-3xl shrink-0 snap-center flex flex-col justify-center items-center transition-all duration-1000 ease-out ${isVisible1?"translate-y-0":"translate-y-16"}`}
             style={{
              background: 'linear-gradient(to bottom, rgb(13, 27, 42), rgba(26, 38, 51, 0.9))'
            }}>
              <img className='h-14 w-auto' src={simpleSetup} alt="" />
              Simple to set up, built to last
            </div>


            <div className={`w-60 h-44 text-white font-inter text-[clamp(1.6rem,5vw,4rem)] md:text-[clamp(1rem,2vw,2rem)] text-center rounded-3xl shrink-0 snap-center flex flex-col justify-center items-center transition-all duration-1000 ease-out ${isVisible1?"translate-y-0":"translate-y-16"}`}
             style={{
              background: 'linear-gradient(to bottom, rgb(13, 27, 42), rgba(26, 38, 51, 0.9))'
            }}>
              <img className='h-14 w-auto' src={connectedSystem} alt="" />
              One connected system
            </div>

            <div className={`w-60 h-44 text-white font-inter text-[clamp(1.6rem,5vw,4rem)] md:text-[clamp(1rem,2vw,2rem)] text-center rounded-3xl shrink-0 snap-center flex flex-col justify-center items-center transition-all duration-1000 ease-out delay-200 ${isVisible1?"translate-y-0":"translate-y-16"}`}
             style={{
              background: 'linear-gradient(to bottom, rgb(13, 27, 42), rgba(26, 38, 51, 0.9))'
            }}>
              <img className='h-14 w-auto' src={designed} alt="" />
              Designed around everyday living
            </div>
            
          </div>
        </div>
      </section>

      <section className='mt-14 '>
        <img className='md:h-[90vh] w-full' src={EcosystemSnap} alt="" />
      </section>

      <section ref={ref2} className='mt-10'>
        <p  className={`font-inter italic text-[clamp(1.2rem,5vw,4rem)] md:text-[clamp(2rem,3vw,3rem)] text-secondary justify-self-center transition-all duration-1000 ease-out  ${isVisible2?"opacity-100 translate-y-0":"opacity-0 translate-y-10"}`}>"One Ecosystem, Complete Protection"</p>
       <Link to="/products"> <button className='h-12 w-auto p-3 rounded-md bg-secondary text-white font-jakarta flex justify-self-center mt-8'>Explore Products</button></Link>
      </section>
      </main>

      <Footer/>

    </>
  )
}

export default About
