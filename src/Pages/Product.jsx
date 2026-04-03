import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import Navbar from "../Components/Navbar.jsx";
import Footer from "../Components/Footer.jsx";
import Rating from "../Components/Rating.jsx";
import reviews from "../Data/Reviews.js";

import img from "../assets/Product_Images/Sentinel Mini Cam.png";
import { FaTruck } from "react-icons/fa";
import { HiOutlineRefresh } from "react-icons/hi";
import { HiShieldCheck } from "react-icons/hi";




const Product = ({ }) => {

  const navigate = useNavigate();
  const location = useLocation();
  const product = location.state?.product
  const [quantity, setQuantity] = useState(1);
  const [showAllReviews, setShowAllReviews] = useState(false);

  return (
    <div>

      {/* Navbar */}
      <Navbar />



      {/* Main Product Wrapper */}
      <div className="md:w-[85vw] justify-self-center h-auto pt-28 grid grid-rows-[2fr_3fr] md:grid-rows-none md:grid-cols-[3fr_4fr]">


        {/* ================= LEFT SIDE (IMAGE) ================= */}
        <div className="flex items-center justify-center md:h-[70vh] h-[50vh]">
          <img src={product.image} alt="Sentinel Mini Cam" className="h-[80%] md:h-[90%]" />
        </div>



        {/* ================= RIGHT SIDE (DETAILS) ================= */}
        <div className="md:pl-10 mx-auto pl-5">


          {/* Product Title + Rating + Description */}
          <div className="flex flex-col gap-3">

            <h1 className="text-secondary text-[clamp(2rem,3vw,3rem)] font-jakarta font-bold">
              {product.name}
            </h1>

            <Rating />

            <ul className="list-disc pl-6 text-gray-500 font-inter">
              <li>1080p HD Live streaming</li>
              <li>Night Vision Support</li>
              <li>Wireless & Comact Design</li>
            </ul>

          </div>



          {/* Pricing + Quantity + Buy */}
          <div className="flex flex-col gap-3 mt-4">


            {/* Price Section */}
            <div className="flex flex-col gap-1 font-inter">

              <div className="text-3xl font-bold font-jakarta text-secondary">
                ₹{product.price}/-
              </div>

              <div className="text-sm text-gray-400 line-through">
                $129.99
              </div>

            </div>



            {/* Stock Status */}
            <div
              className={`text-md ${product.quantity > 10
                  ? "text-greenclr"
                  : product.quantity > 0
                    ? "text-orange-500"
                    : "text-red-500"
                }`}
            >
              {product.quantity > 10
                ? "In Stock"
                : product.quantity > 0
                  ? `Only ${product.quantity} left`
                  : "Out of Stock"}
            </div>



            {/* Quantity Selector */}
            <div className="h-[8vh] w-[40%] border border-black flex">

              {/* Minus Button */}
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="bg-secondary w-1/3 text-white flex justify-center items-center text-[clamp(2rem,2vw,4rem)] font-inter"
              >
                -
              </button>


              {/* Quantity Display */}
              <div className="w-1/3 flex justify-center items-center text-[clamp(2rem,2vw,4rem)] font-inter">
                {quantity}
              </div>


              {/* Plus Button */}
              <button
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                disabled={quantity === 10}
                className="bg-secondary w-1/3 text-white flex justify-center items-center text-[clamp(2rem,2vw,4rem)] font-inter disabled:opacity-50"
              >
                +
              </button>

            </div>



            {/* Buy Now Button */}
            <div className="h-[8vh] w-[40%] flex justify-center items-center bg-secondary text-white font-inter text-[clamp(1.6rem,1vw,2rem)]">

              <button onClick={() => { navigate(`/checkout/${product.id}`,{state: {product,quantity}}) }}>
                Buy Now
              </button>

            </div>


          </div>

        </div>

      </div>

      

      {/* Delivery Return Warrenty Icons  */}

      <div className="flex md:w-auto md:gap-32 md:justify-center w-[90vw] justify-between justify-self-center mt-12">
        <div className="  p-3 w-[10%] flex flex-col items-center">
          <span className="text-secondary text-[clamp(1rem,4vw,5rem)] rounded-lg border border-secondary p-3"><FaTruck /></span>
          <span className="text-secondary leading-tight text-center">Free & Fast <br /> Delivery</span>
        </div>
        <div className=" p-3 w-[10%] flex flex-col items-center">
          <span className="text-secondary text-[clamp(1rem,4vw,5rem)] rounded-lg border border-secondary p-3"><HiOutlineRefresh /></span>
          <span className="text-secondary leading-tight text-center">Easy <br /> Returns</span>
        </div>
        <div className="  p-3 w-[10%]  flex flex-col items-center">
          <span className="text-secondary text-[clamp(1rem,4vw,5rem)] border border-secondary rounded-lg p-3"><HiShieldCheck /></span>
          <span className="text-secondary leading-tight text-center">1 Year<br /> Warrenty</span>
        </div>
      </div>

      <table className="md:w-[60%] w-[85vw] mt-10 border border-gray-300 font-inter justify-self-center">

        <thead className="bg-gray-100">
          <tr>
            <th className="border px-4 py-2 text-left">Feature</th>
            <th className="border px-4 py-2 text-left">Value</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="border px-4 py-2">Resolution</td>
            <td className="border px-4 py-2">1080p</td>
          </tr>

          <tr>
            <td className="border px-4 py-2">Battery</td>
            <td className="border px-4 py-2">72 hrs</td>
          </tr>

          <tr>
            <td className="border px-4 py-2">Weight</td>
            <td className="border px-4 py-2">120g</td>
          </tr>
        </tbody>

      </table>

      {/* Reviews */}
      <div className="mt-10 w-[80%] justify-self-center">

        <h2 className="text-xl font-jakarta font-bold mb-4">
          Customer Reviews
        </h2>

        {(showAllReviews ? reviews : reviews.slice(0, 3)).map((review, index) => (
          <div
            key={index}
            className="border p-4 mb-3 rounded font-inter"
          >
            <h4 className="font-semibold">{review.name}</h4>

            <p className="text-yellow-500">⭐ {review.rating}/5</p>

            <p className="text-gray-600 mt-1">{review.comment}</p>
          </div>
        ))}

        {/* Show More Button */}
        <div className="justify-self-center">  {reviews.length > 3 && (
          <button
            onClick={() => setShowAllReviews(!showAllReviews)}
            className="text-secondary mt-3 p-2 border border-black rounded-xl"
          >
            {showAllReviews ? "Show Less Reviews" : "Show More Reviews"}
          </button>
        )}
        </div>

        <div className="justify-self-center">
          <Link to={"/products"}><button className="font-inter  text-[14px] text-gray-400">more products</button></Link>
        </div>


      </div>

      <Footer />

    </div>
  );
};

export default Product;
