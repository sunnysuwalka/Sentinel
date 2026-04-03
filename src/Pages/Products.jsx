import React, { useEffect } from 'react'
import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLocation } from 'react-router-dom'


import Navbar from '../Components/Navbar'
import { products } from '../Data/Products'
import ProductCard from '../Components/ProductCard'
import Pagination from '../Components/Pagination'
import Footer from '../Components/Footer'
import Checkout from './Checkout'
import UseInView from '../Hooks/UseInView'



const Products = () => {

    const GroupedProducts = products.reduce((acc, product) => {
        const category = product.category;

        if (!acc[category]) {
            acc[category] = [];
        }

        acc[category].push(product);
        return acc;
    }, {});

    
        const [loaded,setLoaded] = useState(false);

          useEffect(() => {
            setLoaded(true);
          }, []);

    const [cameraActive, setCameraActive] = useState(0);
    const [sensorActive, setSensorActive] = useState(0);
    const [accessoryActive, setAccessoryActive] = useState(0);

    const cameraRef = useRef(null);
    const sensorRef = useRef(null);
    const accessoryRef = useRef(null);

    const handleScroll = (e, setActive) => {
        const container = e.target;
        const children = Array.from(container.children);

        const containerCenter = container.scrollLeft + container.offsetWidth / 2;

        let closestIndex = 0;
        let minDistance = Infinity;

        children.forEach((child, index) => {
            const childCenter =
                child.offsetLeft + child.offsetWidth / 2;

            const distance = Math.abs(containerCenter - childCenter);

            if (distance < minDistance) {
                minDistance = distance;
                closestIndex = index;
            }
        });

        setActive(closestIndex);
    };

    const location = useLocation()

    useEffect(() => {
        if (location.hash) {
            const element = document.querySelector(location.hash)
            if (element) {
                element.scrollIntoView({ behavior: "smooth" })
            }
        }
    }, [location])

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


                    <div className='grid grid-cols-1 gap-8'>

                        <div className='font-jakarta text-[clamp(2rem,3vw,3rem)] pl-4 scroll-m-16' id='cameras'>Cameras:</div>
                        <div className='flex gap-14 overflow-x-scroll scrollbar-none px-20 snap-x snap-mandatory'
                            ref={cameraRef}
                            onScroll={(e) => handleScroll(e, setCameraActive)}
                        >

                            {GroupedProducts["Cameras"]?.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}

                        </div>

                        <Pagination totalCards={GroupedProducts["Cameras"]?.length || 0}
                            activeIndex={cameraActive} />


                    </div>

                    <div className='grid grid-cols-1 gap-8'>
                        <div className='font-jakarta text-3xl text-[clamp(2rem,3vw,3rem)] pl-4 scroll-m-16' id='sensors'>Sensors:</div>
                        <div className='flex gap-14 overflow-x-scroll scrollbar-none px-20 snap-x snap-mandatory'
                            ref={sensorRef}
                            onScroll={(e) => handleScroll(e, setSensorActive)}
                        >

                            {GroupedProducts["Sensors"]?.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}

                        </div>

                        <Pagination totalCards={GroupedProducts["Sensors"]?.length || 0}
                            activeIndex={sensorActive} />


                    </div>


                    <div className='grid grid-cols-1 gap-8'>
                        <div className='font-jakarta text-3xl text-[clamp(2rem,3vw,3rem)] pl-4 scroll-m-16' id='accessories' >Accessories & Controllers:</div>
                        <div className='flex gap-14 overflow-x-scroll scrollbar-none px-20 snap-x snap-mandatory'
                            ref={accessoryRef}
                            onScroll={(e) => handleScroll(e, setAccessoryActive)}
                        >

                            {GroupedProducts["Accessories"]?.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}

                        </div>

                        <Pagination totalCards={GroupedProducts["Accessories"]?.length || 0}
                            activeIndex={accessoryActive} />

                    </div>

                    <div className='font-inter justify-self-center text-center m-5 whitespace-pre-line text-[clamp(2rem,3vw,3rem)] italic'><p>{`One Ecosystem. 
                Cameras,Sensors,Lock - all together `}</p></div>
                    <div className='w-[76vw] md:w-[40vw] grid grid-cols-2 gap-4 justify-self-center m-5'>
                        <Link to="/Contact#form"><button className='h-12 w-full rounded-md bg-secondary text-white font-jakarta'>Talk to Expert</button></Link>
                        <Link to="/Usecases"><button className='h-12 w-full px-4 md:px-0 rounded-md bg-secondary text-white font-jakarta'>Where it is Used ?</button></Link>
                    </div>
                </section>
            </main>

            <Footer />

        </>


    )
}

export default Products
