import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'


import Navbar from '../Components/Navbar.jsx'
import Footer from '../Components/Footer.jsx'

import homeOutdoor from "../assets/images/home_outdoor.png"
import homeStairs from "../assets/images/home_stairs.png"
import homeDoor from "../assets/images/home_entry.png"
import homeApp from "..//assets/images/home_app.png"
import ApartmentDoor from "../assets/images/Apartment_Door.png"
import ApartmentHall from "../assets/images/Apartment_Hall.png"
import ApartmentLiving from "../assets/images/Apartment_Living.png"
import ApartmentApp from "../assets/images/Apartment_App.png"
import officeEntrance from "../assets/images/office entrance.png"
import officeWorkingArea from "../assets/images/office workspace.png"
import officeMeetingArea from "../assets/images/office meeting room.png"
import officeManagerCabin from "../assets/images/office manager.png"


const Applications = () => {

    const location = useLocation();

    useEffect(()=>{
      if(location.hash){
        const element = document.querySelector(location.hash)
        if(element){
            element.scrollIntoView({behavior: "smooth"})
        }
      }
    },[location])

    const [loaded,setLoaded] = useState(false);
    useEffect(()=>{
        setLoaded(true)
    },[]);

    return (
        <>

            <Navbar />

            <main className='pt-28'>
                <section>

                    <div className={`w-full flex  justify-center text-center text-[clamp(2rem,4vw,4rem)] font-jakarta font-bold whitespace-pre-line transition-all duration-1000 ease-out  ${loaded?"opacity-100 translate-y-0":"opacity-0 translate-y-10"}`}>{`Products Built 
                for Complete Security.`}</div>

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

                <section id='homes' className='scroll-m-10 '>
                    <div className="pt-6 pl-4 text-[clamp(2rem,3vw,3rem)] font-jakarta font-bold text-secondary md:justify-self-center ">
                        Homes
                    </div>



                <div className='mt-4 relative h-[60vh] md:h-[80vh] overflow-y-scroll scrollbar-none items-center'>
                

                    {/* SLIDE 1 */} 
                    <div className='sticky  top-0  h-full w-[90vw] md:h-[70vh] md:w-[70vw] justify-self-center grid grid-cols-[3fr_4fr] bg-white'>

                        <div className='h-full w-full bg-cover rounded-l-xl' style={{ backgroundImage: `url(${homeOutdoor})` }}></div>
                        <div className='flex flex-col gap-6 pl-6 pt-6 border border-l-0 border-black h-full rounded-r-xl '>
                            <div className='text-secondary font-jakarta text-[clamp(1rem,3vw,3rem)]'>24/7 Perimeter Watch</div>
                            <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Monitor your home's exterior around the clock with live video access and smart detection, so you always know what's happening around your property.</p>
                            <Link to={"/products"}><button className='md:w-[40%] w-[70%] text-white bg-secondary rounded-lg py-4'>Explore Product</button></Link>
                        </div>
                        
                    </div>
                    {/* SLIDE 2 */}
                    <div className='sticky  top-4  h-full w-[90vw] md:h-[70vh] md:w-[70vw] justify-self-center grid grid-cols-[3fr_4fr] bg-white'>

                        <div className='h-full w-full bg-cover rounded-l-xl' style={{ backgroundImage: `url(${homeStairs})` }}></div>
                        <div className='flex flex-col gap-6 pl-6 pt-6 border border-l-0 border-black h-full rounded-r-xl '>
                            <div className='text-secondary font-jakarta text-[clamp(1rem,3vw,3rem)]'>Smart Motion Awareness</div>
                            <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Track movement across key indoor areas like staircases and hallways, adding an extra layer of protection by alerting you to unexpected activity inside your home.</p>
                            <Link to={"/products"}><button className='w-[70%] md:w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button></Link>
                        </div>

                    </div>
                        
                    {/* SLIDE 3 */}
                    <div className='sticky  top-8  h-full w-[90vw] md:h-[70vh] md:w-[70vw] justify-self-center grid grid-cols-[3fr_4fr] bg-white'>

                        <div className='h-full w-full bg-cover rounded-l-xl' style={{ backgroundImage: `url(${homeDoor})` }}></div>
                        <div className='flex flex-col gap-6 pl-6 pt-6 border border-l-0 border-black h-full rounded-r-xl '>
                            <div className='text-secondary font-jakarta text-[clamp(1rem,3vw,3rem)]'>Instant Entry Detection</div>
                            <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Recieve immidiate alert wheather a door is whenever a door is opened or closed, helping you stay aware of every entry and exit — whether you’re home or away.</p>
                            <Link to={"/products"}><button className='w-[70%] md:w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button></Link>
                        </div>
                    </div>    


                    {/* {SLIDE 4} */}
                    <div className='sticky  top-12 h-full  w-[90vw] md:h-[70vh] md:w-[70vw] justify-self-center grid grid-cols-[3fr_4fr] bg-white'>
                        <div className='h-full w-full bg-cover rounded-l-xl' style={{ backgroundImage: `url(${homeApp})` }}></div>
                        <div className='flex flex-col gap-6 pl-6 pt-6 border border-l-0 border-black h-full rounded-r-xl '>
                            <div className='text-secondary font-jakarta text-[clamp(1rem,3vw,3rem)]'>Full Control, From Anywhere</div>
                            <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Check live camera feeds, review activity, and receive instant motion notifications directly on your phone, giving you complete control over your home security anytime, anywhere.</p>
                            <Link to={"/products"}><button className='w-[70%] md:w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button></Link>
                        </div>
                    </div>    

                </div>           



                </section>


                <section id='apartments' className='scroll-m-10'>
                    <div className="pt-6 pl-4 text-[clamp(2rem,3vw,3rem)] font-jakarta font-bold text-secondary md:justify-self-center "  >
                        Apartments
                    </div>



                <div className='mt-4 relative h-[60vh] overflow-y-scroll scrollbar-none items-center'>
                

                    {/* SLIDE 1 */} 
                    <div className='sticky  top-0  h-full w-[90vw] md:h-[70vh] md:w-[70vw] justify-self-center grid grid-cols-[3fr_4fr] bg-white'>

                        <div className='h-full w-full bg-cover rounded-l-xl' style={{ backgroundImage: `url(${ApartmentDoor})` }}></div>
                        <div className='flex flex-col gap-6 pl-6 pt-6 border border-l-0 border-black h-full rounded-r-xl '>
                            <div className='text-secondary font-jakarta text-[clamp(1rem,3vw,3rem)]'>Know every Arrival</div>
                            <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Stay informed the moment someone reaches your door. Sentinel's smart doorbell connects you to your entrance with instant alerts and live access, so you never miss a guest or delivery.</p>
                            <Link to={"/products"}><button className='w-[70%] md:w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button></Link>
                        </div>
                        
                    </div>
                    {/* SLIDE 2 */}
                    <div className='sticky  top-4  h-full w-[90vw] md:h-[70vh] md:w-[70vw] justify-self-center  grid grid-cols-[3fr_4fr] bg-white'>

                        <div className='h-full w-full bg-cover rounded-l-xl' style={{ backgroundImage: `url(${ApartmentHall})` }}></div>
                        <div className='flex flex-col gap-6 pl-6 pt-6 border border-l-0 border-black h-full rounded-r-xl '>
                            <div className='text-secondary font-jakarta text-[clamp(1rem,3vw,3rem)]'>See What Matters Most</div>
                            <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Keep an eye on your living space with discreet indoor monitoring that blends into your home. whether inside or checking remotely, Sentinel helps you stay aware of what matters</p>
                            <Link to={"/products"}><button className='w-[70%] md:w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button></Link>
                        </div>

                    </div>
                        
                    {/* SLIDE 3 */}
                    <div className='sticky  top-8  h-full w-[90vw] md:h-[70vh] md:w-[70vw] justify-self-center  grid grid-cols-[3fr_4fr] bg-white'>

                        <div className='h-full w-full bg-cover rounded-l-xl' style={{ backgroundImage: `url(${ApartmentLiving})` }}></div>
                        <div className='flex flex-col gap-6 pl-6 pt-6 border border-l-0 border-black h-full rounded-r-xl '>
                            <div className='text-secondary font-jakarta text-[clamp(1rem,3vw,3rem)]'>Instant Entry Detection</div>
                            <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Detect potential threats before they bocome emergencies. From broken glass to smoke alerts, Sentinel adds an invisible safety layer watching over your apartment.</p>
                            <Link to={"/products"}><button className='w-[70%] md:w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button></Link>
                        </div>
                    </div>    


                    {/* {SLIDE 4} */}
                    <div className='sticky  top-12 h-full  w-[90vw] md:h-[70vh] md:w-[70vw] justify-self-center  grid grid-cols-[3fr_4fr] bg-white'>
                        <div className='h-full w-full bg-cover rounded-l-xl' style={{ backgroundImage: `url(${ApartmentApp})` }}></div>
                        <div className='flex flex-col gap-6 pl-6 pt-6 border border-l-0 border-black h-full rounded-r-xl '>
                            <div className='text-secondary font-jakarta text-[clamp(1rem,3vw,3rem)]'>Security in your pocket</div>
                            <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Access live feeds, receive smart alerts, and control your entire setup directly from your phone — giving you complete peace of mind, wherever life takes you. </p>
                            <Link to={"/products"}><button className='w-[70%] md:w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button></Link>
                        </div>
                    </div>    

                </div>           

                </section>


                <section id='offices' className='scroll-m-10'>
                    <div className="pt-6 pl-4 text-[clamp(2rem,3vw,3rem)] font-jakarta font-bold text-secondary md:justify-self-center " >
                        Offices
                    </div>



                <div className='mt-4 relative h-[60vh] overflow-y-scroll scrollbar-none items-center'>
                

                    {/* SLIDE 1 */} 
                    <div className='sticky  top-0  h-full w-[90vw] md:h-[70vh] md:w-[70vw] justify-self-center grid grid-cols-[3fr_4fr] bg-white'>

                        <div className='h-full w-full bg-cover rounded-l-xl' style={{ backgroundImage: `url(${officeEntrance})` }}></div>
                        <div className='flex flex-col gap-6 pl-6 pt-6 border border-l-0 border-black h-full rounded-r-xl '>
                            <div className='text-secondary font-jakarta text-[clamp(1rem,3vw,3rem)]'>Secure Every Visit</div>
                            <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Monitor visitors, deliveries and employee movment in real time with intelligent entrance survillance built for professional workspace.</p>
                            <Link to={"/products"}><button className='w-[70%] md:w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button></Link>
                        </div>
                        
                    </div>
                    {/* SLIDE 2 */}
                    <div className='sticky  top-4  h-full w-[90vw] md:h-[70vh] md:w-[70vw] justify-self-center  grid grid-cols-[3fr_4fr] bg-white'>

                        <div className='h-full w-full bg-cover rounded-l-xl' style={{ backgroundImage: `url(${officeWorkingArea})` }}></div>
                        <div className='flex flex-col gap-6 pl-6 pt-6 border border-l-0 border-black h-full rounded-r-xl '>
                            <div className='text-secondary font-jakarta text-[clamp(1rem,3vw,3rem)]'>See Across Entire Floor</div>
                            <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Cover wide office areas with smooth pan,tilt and zoom — giving you complete visibility across desks and daily operations </p>
                            <Link to={"/products"}><button className='w-[70%] md:w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button></Link>
                        </div>

                    </div>
                        
                    {/* SLIDE 3 */}
                    <div className='sticky  top-8  h-full w-[90vw] md:h-[70vh] md:w-[70vw] justify-self-center  grid grid-cols-[3fr_4fr] bg-white'>

                        <div className='h-full w-full bg-cover rounded-l-xl' style={{ backgroundImage: `url(${officeMeetingArea})` }}></div>
                        <div className='flex flex-col gap-6 pl-6 pt-6 border border-l-0 border-black h-full rounded-r-xl '>
                            <div className='text-secondary font-jakarta text-[clamp(1rem,3vw,3rem)]'>Quiet Protection</div>
                            <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Discreet monitoring combined with motion detection safeguards sensitive zones, alerting you instantly to any unauthorized activity.</p>
                            <Link to={"/products"}><button className='w-[70%] md:w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button></Link>
                        </div>
                    </div>    


                    {/* {SLIDE 4} */}
                    <div className='sticky  top-12 h-full  w-[90vw] md:h-[70vh] md:w-[70vw] justify-self-center  grid grid-cols-[3fr_4fr]  bg-white'>
                        <div className='h-full w-full bg-cover rounded-l-xl bg-center' style={{ backgroundImage: `url(${officeManagerCabin})` }}></div>
                        <div className='flex flex-col gap-6 pl-6 pt-6 border border-l-0 border-black h-full rounded-r-xl '>
                            <div className='text-secondary font-jakarta text-[clamp(1rem,3vw,3rem)]'>Total Control</div>
                            <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>View live feeds,recieve alerts,and manage your entire system from single dashboard — designed for leaders who stay in control</p>
                            <Link to={"/products"}><button className='w-[70%] md:w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button></Link>
                        </div>
                    </div>    

                </div>           

                </section>












                {/* <div className='flex flex-col overflow-scroll items-center mt-6 w-full h-[75vh] border-4 justify-self-center gap-10 scrollbar-none'>

                SLIDE 1

                <div className='h-[73vh] w-[80%] grid grid-cols-2 shrink-0'>
                    <img src={homeOutdoor} alt="" className='h-[60%] w-full rounded-l-xl'/>
                    <div className='flex flex-col gap-6 pl-6 pt-6 border h-[60%] rounded-r-xl '>
                        <div className='text-secondary font-jakarta text-[clamp(2rem,3vw,3rem)]'>24/7 Perimeter Watch</div>
                        <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Monitor your home's exterior around the clock with live video access and smart detection, so you always know what's happening outside your property.</p>
                        <button className='w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button>
                    </div>
                </div>

                SLIDE 2
                <div className='h-[73vh] w-[80%] grid grid-cols-2 shrink-0'>
                    <img src={homeStairs} alt="" className='h-[60%] w-full rounded-l-xl'/>
                    <div className='flex flex-col gap-6 pl-6 pt-6 border h-[60%] rounded-r-xl '>
                        <div className='text-secondary font-jakarta text-[clamp(2rem,3vw,3rem)]'>Smart Motion Awareness</div>
                        <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Track movement across key indoor areas like staircases and hallways, adding an extra layer of protection by alerting you to unexpected activity inside your home.</p>
                        <button className='w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button>
                    </div>
                </div>

                SLIDE 3
                <div className='h-[73vh] w-[80%] grid grid-cols-2 shrink-0'>
                    <img src={homeDoor} alt="" className='h-[60%] w-full rounded-l-xl'/>
                    <div className='flex flex-col gap-6 pl-6 pt-6 border h-[60%] rounded-r-xl '>
                        <div className='text-secondary font-jakarta text-[clamp(2rem,3vw,3rem)]'>Instant Entry Detection</div>
                        <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Recieve immidiate alert wheather a door is whenever a door is opened or closed, helping you stay aware of every entry and exit — whether you’re home or away.</p>
                        <button className='w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button>
                    </div>
                </div>

                 SLIDE 4
                <div className='h-[73vh] w-[80%] grid grid-cols-2 shrink-0'>
                    <img src={homeApp} alt="" className='h-[60%] w-full rounded-l-xl'/>
                    <div className='flex flex-col gap-6 pl-6 pt-6 border h-[60%] rounded-r-xl '>
                        <div className='text-secondary font-jakarta text-[clamp(2rem,3vw,3rem)]'>Full Control, From Anywhere</div>
                        <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Check live camera feeds, review activity, and receive instant motion notifications directly on your phone, giving you complete control over your home security anytime, anywhere.</p>
                        <button className='w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button>
                    </div>
                </div>

            </div>

        </section>

        
        <section>
           <div className="pt-6 pl-4 text-[clamp(2rem,3vw,3rem)] font-jakarta font-bold text-secondary md:justify-self-center ">
              Apartments
           </div>

            <div className='flex flex-col overflow-scroll items-center mt-6 w-full h-[75vh] border-4 justify-self-center gap-10 scrollbar-none'>

                SLIDE 1

                <div className='h-[73vh] w-[80%] grid grid-cols-2 shrink-0'>
                    <img src={ApartmentDoor} alt="" className='h-[60%] w-full rounded-l-xl'/>
                    <div className='flex flex-col gap-6 pl-6 pt-6 border h-[60%] rounded-r-xl '>
                        <div className='text-secondary font-jakarta text-[clamp(2rem,3vw,3rem)]'>24/7 Perimeter Watch</div>
                        <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Monitor your home's exterior around the clock with live video access and smart detection, so you always know what's happening outside your property.</p>
                        <button className='w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button>
                    </div>
                </div>

                SLIDE 2
                <div className='h-[73vh] w-[80%] grid grid-cols-2 shrink-0'>
                    <img src={ApartmentHall} alt="" className='h-[60%] w-full rounded-l-xl'/>
                    <div className='flex flex-col gap-6 pl-6 pt-6 border h-[60%] rounded-r-xl '>
                        <div className='text-secondary font-jakarta text-[clamp(2rem,3vw,3rem)]'>24/7 Perimeter Watch</div>
                        <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Monitor your home's exterior around the clock with live video access and smart detection, so you always know what's happening outside your property.</p>
                        <button className='w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button>
                    </div>
                </div>

                SLIDE 3
                <div className='h-[73vh] w-[80%] grid grid-cols-2 shrink-0'>
                    <img src={ApartmentLiving} alt="" className='h-[60%] w-full rounded-l-xl'/>
                    <div className='flex flex-col gap-6 pl-6 pt-6 border h-[60%] rounded-r-xl '>
                        <div className='text-secondary font-jakarta text-[clamp(2rem,3vw,3rem)]'>24/7 Perimeter Watch</div>
                        <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Monitor your home's exterior around the clock with live video access and smart detection, so you always know what's happening outside your property.</p>
                        <button className='w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button>
                    </div>
                </div>

                SLIDE 4
                 <div className='h-[73vh] w-[80%] grid grid-cols-2 shrink-0'>
                    <img src={ApartmentApp} alt="" className='h-[60%] w-full rounded-l-xl'/>
                    <div className='flex flex-col gap-6 pl-6 pt-6 border rounded-r-xl '>
                        <div className='text-secondary font-jakarta text-[clamp(2rem,3vw,3rem)]'>24/7 Perimeter Watch</div>
                        <p className='text-secondary font-inter text-[clamp(1rem,2vw,2rem)] italic'>Monitor your home's exterior around the clock with live video access and smart detection, so you always know what's happening outside your property.</p>
                        <button className='w-[40%] text-white bg-secondary rounded-lg py-4'>Explore Product</button>
                    </div>
                </div>

            </div>

        </section> */}

            </main>
            <Footer/>
        </>
    )
}

export default Applications




