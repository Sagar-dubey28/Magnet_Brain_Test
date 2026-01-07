import React, { useContext, useEffect, useState } from "react";

import toast from "react-hot-toast";
import { CartContext } from "../context/context";

const Home = () => {
  const { addToCart } = useContext(CartContext);
  const [product, setProduct] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      // console.log(data);
      setProduct(data);
    };
    fetchProducts();
  }, []);

  return (
    <>
      <div
        className="flex flex-wrap gap-20 mt-10
     "
      >
        {product.map((item) => (
          <div key={item.id} className="">
            <img src={item.image} className="h-[200px] w-[200px]" />
            <p>{item.title}</p>
            <p className="text-2xl ">{item.price} INR</p>
            <button
              onClick={() => {
                addToCart(item);
                toast.success("Item Successfully Added To The Cart");
              }}
              className="bg-amber-600 text-white px-4 py-2 rounded "
            >
              Add to card
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default Home;
