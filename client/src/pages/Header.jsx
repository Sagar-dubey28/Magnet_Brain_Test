import React, { useContext } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { CartContext } from "../context/context";
import { NavLink } from "react-router-dom";

const Header = () => {

  const{cartItems} = useContext(CartContext);
  return (
    <>
       <div className="container flex justify-between py-5 bg-amber-900 text-amber-50 rounded
       ">
             <div className='pl-2'>Logo</div>
             <div className='flex gap-4 items-center'>
                 <div><NavLink to="/">Home</NavLink></div>
                 <div>Mem</div>
                 <div>Women</div>
                 <div className='text-2xl'> <NavLink to="/cart"><FaShoppingCart/> <span className="absolute ml-10 top-1">{cartItems.length}</span></NavLink> </div>
             </div>
             <div className=' flex gap-4 px-4'>
               <div>Login</div>
               <div>Signup</div>
             </div>
       </div>
    </>
  )
}

export default Header