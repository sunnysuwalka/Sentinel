import React from 'react'
import { useEffect, useRef, useState } from 'react'




const UseInView = (threshold = 0.2) => {


    const ref = useRef(null)
    const [IsVisible, setIsVisble] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisble(true);
                    observer.disconnect();
                }
            }, { threshold }
        );

        if (ref.current) observer.observe(ref.current);

        return () => observer.disconnect();


    }, [threshold]);


    return [ref, IsVisible]

};




export default UseInView
