import React from "react";
import { NavLink } from "react-router-dom";

const Fail = () => {
  return (
    <>
      <h1 className="text-center"> Payment failed </h1>
       <NavLink to="/"> Go to Home</NavLink>
    </>
  );
};

export default Fail;
