import React from 'react'
import {products} from "../Data/Products.js"
import { useLocation, useParams } from "react-router-dom";


import img from "../assets/Product_Images/Sentinel Mini Cam.png"

import { FiPhone } from 'react-icons/fi'
import { FaPhone } from 'react-icons/fa'
import { MdCall } from 'react-icons/md'

import { BiLocationPlus } from 'react-icons/bi'
import { FaLocationPin } from 'react-icons/fa6'
import { FaLocationDot } from 'react-icons/fa6'

const Checkout = ({}) => {

    const {productId} = useParams();
    const location = useLocation();
    const quantity = location.state?.quantity || 1
    const product = products.find(
    (p) => p.id === Number(productId));
    
    const gstPercentage = 18;
    const productTotal = product.price * quantity;
    const GSTAmount = (productTotal * gstPercentage)/100;
    const DisscountPercentage = 10;
    const DisscountAmount = (productTotal * DisscountPercentage)/100;
    const ShippingCost = 0;
    const GrandTotal = Math.round(productTotal + GSTAmount + ShippingCost - DisscountAmount);
    

      if (!product) {
    return <div className="text-black">Loading...</div>;
    console.log("Product received:", product);
  }
  return (
    <>
        <div className='grid grid-rows-[2fr_3fr] grid-cols-1 md:grid-rows-none md:grid-cols-[1.2fr_3fr] h-auto bg-secondary md:h-[90vh] md:w-[90vw] w-[90%] mx-auto mt-10 rounded-md'> 

            {/* Left Part */}
            <div className=' md:border-r-4 border-green-300 p-5 md:flex md:flex-col gap-10 '>

                <div className='border border-gray-600 flex h-[25%] md:h-auto gap-4 p-2 rounded-xl'>
                    <div className='bg-gray-300 md:h-full w-[30%] md:w-[40%] rounded-md flex justify-center'>
                        <img src={product.image} alt="" className='h-full' />
                    </div>

                    <div className='flex flex-col justify-center'><span className='font-semibold font-jakarta text-[clamp(1rem,1vw,2rem)] text-white'>{product.name}</span>
                        <p className='text-gray-500 text-[14px] font-inter'>{product.price}/-</p>
                        <p className='text-gray-500 text-[14px] font-inter'>Qty. {quantity} pcs</p>
                    </div>
                    
                </div>

                <div className='grid grid-row-[1fr_4fr] md:mt-0 mt-4 gap-6'>
                    <span className='font-jakarta text-white text-[clamp(1rem,1vw,2rem)]'>Billing Information:-</span>
                    <div className='grid grid-rows-5 gap-1 text-gray-400 font-inter'>
                        <div className='flex justify-between'>
                            <span>Product Cost</span> <span>{product.price*quantity}/-</span>
                        </div>
                        <div className='flex justify-between'>
                            <span>GST charges </span> <span>{GSTAmount}/-</span>
                        </div>
                        
                        <div className='flex justify-between'>
                            <span>Shipping Cost</span><span>{ShippingCost}/-</span>
                        </div>
                        <div className='flex justify-between'>
                            <span>Disscount </span> <span>{DisscountPercentage}%</span>
                        </div>

                        <div className='text-white text-[clamp(1rem,2vw,2rem)] flex justify-between'>
                            <span>Grand Total</span> <span>{GrandTotal}/-</span>
                        </div>

                    </div>
                </div>

                <div className='h-[1px] w-full bg-gray-600 mt-6 md:hidden'></div>

            </div>

            

            {/* Rigth Part */}
            <div className='p-6 w-full md:h-auto h-fit'>
                <form className="flex flex-col justify-self-center w-[100%] md:w-auto text-white">

                    <div className='flex flex-col gap-4 '>
                        <div className='text-white font-semibold flex items-center gap-2 text-[clamp(1rem,1vw,2rem)] font-jakarta'> <MdCall/> Contact Details</div>
                        <input type="text" name='name' placeholder='Name' className='bg-transparent focus:outline-none border border-gray-600 p-2 rounded-md w-[90%] ml-4 font-inter'/>
                        <input type="tel" name='name' placeholder='Phone no.' className='bg-transparent focus:outline-none border border-gray-600 p-2 rounded-md w-[90%] ml-4 font-inter'/>
                    </div>

                    <div className='flex flex-col gap-4 mt-10'>
                        <div className='text-white font-semibold flex items-center gap-2 text-[clamp(1rem,1vw,2rem)] font-jakarta' > <FaLocationDot/> Address Details</div>
                        <input type="text" name='name' placeholder='House No. / Building name' className='bg-transparent focus:outline-none border border-gray-600 p-2 rounded-md w-[90%] ml-4 font-inter'/>
                        <input type="text" name='name' placeholder='Street / Area' className='bg-transparent focus:outline-none border border-gray-600 p-2 rounded-md w-[90%] ml-4 font-inter'/>

                        <div className='w-[60%] flex flex-wrap md:flex-nowrap md:gap-10 gap-4 ml-4 font-inter'>

                            <select name="City" id="" className='bg-transparent text-gray-400 focus:outline-none w-36 border border-gray-600 p-2 rounded-md scrollbar-hide '>
                                 <option value="" disabled selected >Select State</option>

                                <option value="delhi">Delhi</option>
                                <option value="mumbai">Mumbai</option>
                                <option value="bangalore">Bangalore</option>
                                <option value="hyderabad">Hyderabad</option>
                                <option value="chennai">Chennai</option>
                                <option value="pune">Pune</option>
                                <option value="jaipur">Jaipur</option>
                                <option value="ahmedabad">Ahmedabad</option>
                                <option value="chandigarh">Chandigarh</option>
                                <option value="indore">Indore</option>
                                <option value="lucknow">Lucknow</option>
                                <option value="noida">Noida</option>
                                <option value="gurgaon">Gurgaon</option>
                                <option value="faridabad">Faridabad</option>

                                <option value="other">Other City</option>
                            </select>

                            <select name="City" id="" className='bg-transparent  text-gray-400 focus:outline-none w-36 border border-gray-600 p-2 rounded-md scrollbar-hide'>
                                 <option value="" disabled selected >Select City</option>

                                <option value="delhi">Delhi</option>
                                <option value="mumbai">Mumbai</option>
                                <option value="bangalore">Bangalore</option>
                                <option value="hyderabad">Hyderabad</option>
                                <option value="chennai">Chennai</option>
                                <option value="pune">Pune</option>
                                <option value="jaipur">Jaipur</option>
                                <option value="ahmedabad">Ahmedabad</option>
                                <option value="chandigarh">Chandigarh</option>
                                <option value="indore">Indore</option>
                                <option value="lucknow">Lucknow</option>
                                <option value="noida">Noida</option>
                                <option value="gurgaon">Gurgaon</option>
                                <option value="faridabad">Faridabad</option>

                                <option value="other">Other City</option>
                            </select>

                            <input type="text" name='pincode' placeholder='Pin Code' className='bg-transparent w-36 focus:outline-none border border-gray-600 p-2 rounded-md font-inter'/>

                        </div>

                    </div>

                    <div className=' flex justify-center justify-self-center'>
                        <button className='w-[40%] text-white border border-white rounded-md p-2 ml-4 mt-6'>Place Order</button>
                    </div>
                      
                </form>
            </div>


        </div>
        
    </>

    
  )
}

export default Checkout
