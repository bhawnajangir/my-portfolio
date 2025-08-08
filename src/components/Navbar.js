import React from 'react'
import { useState } from 'react'
import {  Link} from "react-router-dom";


// import { a } from 'react-router-dom';


function Navbar() {
  const[click,setClick]=useState(false);
  const onHandle=()=>{
    console.log(click)
    setClick((prev)=>{
      return !prev;
    });

  }
  return (
    <div>
{/* DESKTOP SIZE MENU BAR  */}

     <nav className="hidden md:flex bg-black text-white px-5 h-16 cursor-pointer  justify-between items-center">
        <div className="logo text-2xl font-black hover:text-gray-400 "><span className=' text-red-500 '>B</span>hawna <span className='text-red-500'>J</span>angir</div>
        <ul className="nav space-x-5 ">
          <li className= ' p-4 hover:bg-red-400'><Link to="/home">Home</Link></li>
          <li className='hover:text-red-500'><Link to="/about">About</Link></li>
          <li  className='hover:text-red-500'><Link to="/projects">Projects</Link></li>
          <li className='hover:text-red-500'><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
      {/* MENU-BAR FOR MOBILE  */}

      <nav className="bg-black text-white p-7 md:hidden space-y-6 ">
        <div className="div flex justify-between">
        <div className="logo text-2xl font-black hover:text-gray-40 "><span className=' text-red-500 '>B</span>hawna <span className='text-red-500'>J</span>angir</div>
        <div><i className="fa-solid fa-bars text-2xl cursor-pointer" onClick={onHandle}></i></div>
        </div>
        { click && <ul className=" bg-black space-y-2 ">
          <li className='hover:text-red-500'><Link to="/">Home</Link></li>
          <li className='hover:text-red-500'><Link to="/about">About</Link></li>
          <li  className='hover:text-red-500'><Link to="/projects">Projects</Link></li>
          <li className='hover:text-red-500'><Link to="/contact">Contact</Link></li>
        </ul>
}
      </nav>
       

    </div>
  )
}

export default Navbar
