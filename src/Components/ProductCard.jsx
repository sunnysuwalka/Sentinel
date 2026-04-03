import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'


const ProductCard = ({ product }) => {

  const navigate = useNavigate();

  return (

    <div
      className="w-64 md:w-[35vw] md:h-[100%] rounded-2xl p-6  flex flex-col items-start shrink-0 snap-center"
      style={{
        background: 'linear-gradient(to bottom, rgb(13, 27, 42), rgba(26, 38, 51, 0.9))'
      }}
    >
      {/* Product Image */}
      <div className="w-full flex justify-center mb-4">
        <img 
          src={product.image} 
          alt={product.name}
          className="h-44 object-contain"
        />
      </div>

      {/* Product Name */}
      <h3 className="text-white text-[clamp(1.6rem,4vw,6rem)] md:text-[clamp(2rem,2vw,3rem)] font-semibold mb-2">
        {product.name}
      </h3>

      {/* Product Description */}
      <p className="text-gray-400 text-[clamp(1rem,2vw,2rem)] mb-6">
        {product.description}
      </p>

      {/* Bottom Section - Price and Button */}
      <div className="w-full flex items-center justify-between mt-auto">
        <span className="text-white text-2xl md:text-[clamp(2rem,2vw,3rem)] font-bold">
          ₹{product.price}
        </span>
        <button className="text-white text-[clamp(1.6rem,4vw,6rem)] md:text-[clamp(1rem,2vw,2rem)] flex items-center gap-1 hover:gap-2 transition-all" onClick={()=>{
          navigate("/product",{state: {product}})
        }}>
          Explore
          <span>→</span>
        </button>
      </div>
    </div>
  )
}

export default ProductCard

