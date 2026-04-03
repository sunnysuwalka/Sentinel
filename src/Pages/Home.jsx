import React from "react"
import { useState } from "react"
import { useEffect } from "react"
import { Link } from "react-router-dom"


import UseInView from "../Hooks/UseInView"
import Navbar from "../Components/Navbar"
import ProductCard from "../Components/ProductCard"
import Footer from "../Components/Footer"

// Images
import HeroImg from "../assets/images/Home_hero_img.jpg"
import HouseImg from "../assets/images/house_cover_img.jpg"
import ApartmentImg from "../assets/images/Apartment_cover_img.jpg"
import OfficeImg from "../assets/images/Office_cover_img.webp"
import StepOneImg from "../assets/images/Device_installation.png"
import DomeCam from "../assets/Product_Images/Sentinel CCTV.png"
import MiniCam from "../assets/images/Mini Cam.png"
import DoorSensor from "../assets/images/Door Sensor.png"
import TouchPanel from "../assets/images/Touch Panel.png"
import SentinelAbout from "../assets/images/Sentinel About.png"


const Home = () => {

  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const [ref1,isVisible1] = UseInView();
  const [ref2,isVisible2] = UseInView();
  const [ref3,isVisible3] = UseInView();

  return (
    <>
      <Navbar />

      <main>
       <section className="relative h-[80vh] w-full grid grid-rows-[4fr_2fr_2fr] overflow-hidden">

      {/* Background Layer */}
      <div
        className={`
          absolute inset-0 bg-cover  
          transition-opacity duration-1000 ease-out
          ${loaded ? "opacity-100" : "opacity-0"}
        `}
        style={{
          backgroundImage: `
            linear-gradient(
              to bottom,
              rgba(0,0,0,0.55),
              rgba(0,0,0,0.15)
            ),
            url(${HeroImg})
          `,
          backgroundPosition: "80% bottom",
        }}
      />

      {/* Hero Content */}
      <div className={`relative z-10 flex items-end justify-center p-0 transition-all ease-out duration-1000 ${loaded?"translate-y-0 opacity-100":"translate-y-3 opacity-50"}`}>
        <h1 className="text-white font-bold text-[clamp(2rem,7vw,4rem)] leading-tight">
          Security, Simplified
        </h1>
      </div>

      <div className={`relative z-10 flex items-center p-8 justify-self-center transition-all ease-out duration-1000 delay-500 ${loaded? "translate-y-0: opacity-100":"translate-y-4 opacity-0"}`}>
        <p className="text-white text-center whitespace-pre-line text-[clamp(1rem,2vw,2rem)]">
          {`Smart protection that blends into everyday life 
           — easy to set up, simple to use, and built to keep what matters safe.`}
        </p>
      </div>

      <div className="relative z-10 justify-self-center flex justify-center w-[15%] items-start pt-8">
        <Link to={"/products"}>
          <button className="md:w-full h-12 px-10 rounded-lg bg-secondary text-white font-jakarta">
            Explore
          </button>
        </Link>
      </div>

    </section>

        <section>
          <div className="grid grid-cols-1">
            <div className="pt-6 pl-4 text-[clamp(2rem,3vw,3rem)] font-jakarta font-bold text-secondary md:justify-self-center ">
              What we Protect:
            </div>

            <div ref={ref1} className={`flex justify-start snap-x snap-mandatory gap-10 scrollbar-none overflow-y-hidden md:pl-28 pl-10`}>
              {/* Card 1 */} <Link to="/usecases#homes" className="block w-[65%] md:w-[28%] mt-6 justify-self-center aspect-[3/4]">
                <div  className={`h-full grid grid-rows-2 items-end bg-cover bg-center snap-center transition-all ease-in-out duration-1000 ${isVisible1?"opacity-100 translate-y-0":"opacity-100 translate-y-32"}`}
                  style={{
                    backgroundImage: `
              linear-gradient(
              to bottom,
              rgba(0,0,0,0.55),
              rgba(0,0,0,0.15)),url(${HouseImg})`
                  }}
                >
                  <p className="text-[clamp(2rem,4vw,4rem)] md:text-3xl lg:text-4xl font-bold text-white text-center font-jakarta">
                    Houses
                  </p>

                  <div className="h-[30%] md:h-[28%] lg:h-[25%] bg-secondary text-white text-[clamp(1.4rem,4vw,3rem)] md:text-xl lg:text-2xl flex items-center justify-center font-inter">
                    <p>Learn More</p>
                  </div>
                </div>
              </Link>

              {/* Card 2 */} <Link to="/usecases#homes" className="block  w-[65%]  md:w-[28%] mt-6 justify-self-center aspect-[3/4]">
                <div className={`h-full grid grid-rows-2 items-end bg-cover bg-center snap-center transition-all ease-in-out duration-1000 delay-300 ${isVisible1?"opacity-100 translate-y-0":"opacity-100 translate-y-32"}`}
                  style={{
                    backgroundImage: `
              linear-gradient(
              to bottom,
              rgba(0,0,0,0.55),
              rgba(0,0,0,0.15)),url(${ApartmentImg})`
                  }}
                >
                  <p className="text-[clamp(2rem,4vw,4rem)] w-[100%] md:text-3xl lg:text-4xl font-bold text-white text-center font-jakarta">
                    Apartments
                  </p>

                  <div className="h-[30%] md:h-[28%] lg:h-[25%] bg-secondary text-white text-[clamp(1.4rem,4vw,3rem)] md:text-xl lg:text-2xl flex items-center justify-center font-inter">
                    <p>Learn More</p>
                  </div>
                </div>
              </Link>

              {/* Card 3 */} <Link to="/usecases#homes" className="block w-[65%] md:w-[28%] mt-6 justify-self-center aspect-[3/4]">
                <div className={`h-full grid grid-rows-2 items-end bg-cover bg-center snap-center transition-all ease-in-out duration-1000 delay-500 ${isVisible1?"opacity-100 translate-y-0":"opacity-100 translate-y-32"}`}
                  style={{
                    backgroundImage: `
              linear-gradient(
              to bottom,
              rgba(0,0,0,0.55),
              rgba(0,0,0,0.15)),url(${OfficeImg})`
                  }}
                >
                  <p className="text-[clamp(2rem,4vw,4rem)] md:text-3xl lg:text-4xl font-bold text-white text-center font-jakarta">
                    Offices
                  </p>

                  <div className="h-[30%] md:h-[28%] lg:h-[25%] bg-secondary text-white text-[clamp(1.4rem,4vw,3rem)] md:text-xl lg:text-2xl flex items-center justify-center font-inter">
                    <p>Learn More</p>
                  </div>
                </div>
              </Link>


            </div>
          </div>

          <div  className="mt-24">
            <div ref={ref2} className="w-[65%] grid grid-rows-4 md:grid-rows-none md:grid-cols-4  md:gap-0 py-4 md:py-0 md:w-[80vw] md:h-[25vh] bg-transparent md:-skew-x-12 mx-auto">

              <div className= {`border-b md:border md:h-auto bg-secondary py-3 border-white flex flex-col justify-center items-center transition-all ease-in-out duration-1000 origin-top ${isVisible2?"md:translate-x-0 md:translate-y-0 translate-y-0":"md:-translate-x-12 md:translate-y-0 -translate-y-6"}`} >
                <p className="text-white font-jakarta text-[clamp(2rem,3vw,3rem)]">99.9%</p>
                <p className="text-white font-jakarta text-[clamp(1rem,2vw,2rem)]">System Uptime</p>
              </div>

              <div className={`border-b md:border md:h-auto bg-secondary border-white flex flex-col justify-center items-center transition-all ease-in-out duration-1000  origin-top ${isVisible2?"md:translate-x-0 md:translate-y-0 translate-y-0":"md:-translate-x-24 md:translate-y-0 -translate-y-12"}`}>
                <p className="text-white font-jakarta text-[clamp(2rem,3vw,3rem)]">Alerts</p>
                <p className="text-white font-jakarta text-[clamp(1rem,2vw,2rem)]">in just 2 Secs</p>
              </div>

              <div className={`border-b md:border md:h-auto bg-secondary border-white flex flex-col justify-center items-center transition-all ease-in-out duration-1000  origin-top ${isVisible2?"md:translate-x-0 md:translate-y-0 translate-y-0":"md:-translate-x-44 md:translate-y-0 -translate-y-18"}`}>
                <p className="text-white font-jakarta text-[clamp(2rem,3vw,3rem)]">24 / 7</p>
                <p className="text-white font-jakarta text-[clamp(1rem,2vw,2rem)]">Cloud Monitoring</p>
              </div>

              <div className={`border-b md:border md:h-auto bg-secondary border-white flex flex-col justify-center items-center transition-all ease-in-out duration-1000 origin-top ${isVisible2?"md:translate-x-0 md:translate-y-0 translate-y-0":"md:-translate-x-52 md:translate-y-0 -translate-y-24"}`}>
                <p className="text-white font-jakarta text-[clamp(2rem,3vw,3rem)]">Military</p>
                <p className="text-white font-jakarta text-[clamp(1rem,2vw,2rem)]">Grade Enctyption</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center md:flex-row gap-8 mt-24 md:justify-center">

            <div className="w-[80vw] md:w-[30vw] md:aspect-[4/5] grid grid-rows-2 ">
              <div className="bg-cover bg-center rounded-t-2xl" style={{ backgroundImage: `url(${MiniCam})` }}></div>
              <div className="border rounded-b-2xl flex flex-col pl-2 gap-6">
                <p className="text-[clamp(2rem,2vw,3rem)] text-secondary font-jakarta p-x-4">Sentinel Mini Cam</p>
                <p>Sentinel Mini Cam is a compact, cube shaped security camera.its small, modern design allows for discreet placement on shelves or desks.</p>
                <Link to={"/product"}><button className="w-[45%] h-12 rounded-lg bg-secondary text-white font-jakarta ">Explore</button></Link>
              </div>
            </div>


            <div className="w-[80vw] md:w-[30vw] md:aspect-[4/5] grid grid-rows-2 ">
              <div className="bg-cover rounded-t-2xl" style={{ backgroundImage: `url(${DoorSensor})` }}></div>
              <div className="border rounded-b-2xl flex flex-col pl-2 gap-6">
                <p className="text-[clamp(2rem,2vw,3rem)] text-secondary font-jakarta p-x-4">Sentinel Door Sensor</p>
                <p>Sentinel Mini Cam is a compact, cube shaped security camera.its small, modern design allows for discreet placement on shelves or desks.</p>
                <Link to={"/product"}><button className="w-[45%] h-12 rounded-lg bg-secondary text-white font-jakarta ">Explore</button></Link>
              </div>
            </div>

            <div className="w-[80vw] md:w-[30vw] md:aspect-[4/5] grid grid-rows-2 ">
              <div className="bg-cover bg-center rounded-t-2xl" style={{ backgroundImage: `url(${TouchPanel})` }}></div>
              <div className="border rounded-b-2xl flex flex-col pl-2 gap-6">
                <p className="text-[clamp(2rem,2vw,3rem)] text-secondary font-jakarta p-x-4">Sentinel Touch Panel</p>
                <p>Sentinel Mini Cam is a compact, cube shaped security camera.its small, modern design allows for discreet placement on shelves or desks.</p>
                <Link to={"/product"}><button className="w-[45%] h-12 rounded-lg bg-secondary text-white font-jakarta ">Explore</button></Link>
              </div>
            </div>

          </div>

          <div className="mt-20 flex flex-col items-center md:flex-row">
            <div className="w-[80vw] aspect-[3/4] md:w-[60%] md:aspect-[4/2] bg-cover bg-center rounded-r-lg shrink-0" style={{ backgroundImage: `url(${SentinelAbout})` }}></div>
            <div className="p-4 flex flex-col gap-12"><p className="text-[clamp(2rem,2vw,3rem)] font-inter text-secondary ">Sentinel is a smart security ecosystem designed to give you control, clarity, and complete peace of mind.</p>
              <Link to={"/knowus"}><button className="w-[40%] h-12 rounded-lg bg-secondary text-white font-jakarta">Know More</button></Link>
            </div>
          </div>



        </section>
      </main>

      <Footer />
    </>
  )
}

export default Home