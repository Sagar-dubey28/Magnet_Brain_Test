import React from 'react'
import { NavLink } from "react-router-dom";

const Success = () => {
  return (
    <>
    <h1 className='text-center'>Sucesful Payment</h1>
    <NavLink to="/"> Go to Home</NavLink>
    </>
  )
}

export default Success