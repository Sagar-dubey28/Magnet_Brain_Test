import React, { useContext,useState } from "react";
import { CartContext } from "../context/context";
import {loadStripe} from "@stripe/stripe-js"
import toast from "react-hot-toast";
import axios from "axios";

const Cart = () => {
  const { cartItems, removeItem,totalAmount } = useContext(CartContext);
  const [email,setEmail]= useState("")

  

  const handleCheckout = async()=>{

    
    if(!email){
      toast.error("cart is empty");
      return;
    }
    
     if(cartItems.length === 0){
      toast.error("cart is empty");
      return;
     }
     toast.loading("redirecting to checkout ...");

     try {
      const res = await axios.post("http://localhost:4500/api/payment/checkout", {cartItems,email})
      window.location.href = res.data.url;
    } catch (error) {
      toast.dismiss();
      toast.error("checkout failed")
    }
  }

  return (
    <div >
      <h2 className="text-5xl text-center">Cat Items</h2>
      <div className="flex gap-4 my-6 ">
        <label className="p-2 ">Enter Your email</label>
        <input type="email"  value={email} onChange={(e) => setEmail(e.target.value)} placeholder="example@gmail.com" className="border p-2 " />
      </div>
      <div>
        {cartItems.length === 0 && <p>Cart is Empty</p>}

        <div className=" flex gap-2 flex-wrap ">
          {cartItems.map((item) => (
            <div key={item.id} className="flex items-center gap-6 border p-4 rounded">
              <img src={item.image} className="w-28 h-28 " />
              <div className="flex-1">
                 <h3 className="font-semibold">{item.title}</h3>
                 <p>{item.price}</p>
              </div>
              <button onClick={()=>  { removeItem(item.id) ; toast.success('Item Successfully Removed')} } className="text-red-600 ">Delete</button>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-between items-center border pt-6">
             <h3 className="text-xl ml-5 "> Total : {totalAmount.toFixed(2)}</h3>
             <button onClick={handleCheckout} className="bg-green-600 text-white px-6 py-3 rounded-2xl mb-10 mr-10 ">Proceed to checkout</button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
