import {Routes, Route} from "react-router-dom";


import Navbar from "./Components/Navbar"
import Home from "./Pages/Home"
import Products from "./Pages/Products"
import Contact from "./Pages/Contact";
import KnowUs from "./Pages/KnowUs";
import UseCases from "./Pages/UseCases";
import Login from "./Pages/Login.jsx"
import Checkout from "./Pages/Checkout.jsx";
import Product from "./Pages/Product.jsx";
import Faqs from "./Pages/Faqs.jsx";
import ScrollToTop from "./Components/ScrollToTop.jsx";

function App() {
  return (
    <>

    <ScrollToTop/>
     <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/Products" element={<Products/>}/>
        <Route path="/UseCases" element={<UseCases/>}/>
        <Route path="/KnowUs" element={<KnowUs/>}/>
        <Route path="/Contact" element={<Contact/>}/>
        <Route path="/Login" element={<Login/>}/>
        <Route path="/checkout/:productId" element={<Checkout/>}/>
        <Route path="/product" element={<Product/>}/>
        <Route path="/Faq" element={<Faqs/>}/>
     </Routes>

     
    </>
  )
}

export default App
