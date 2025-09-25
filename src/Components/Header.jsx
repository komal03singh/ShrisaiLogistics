"use client"
import React from 'react'
import {motion} from "motion/react"

function Header() {
  return (
    <div className='flex items-center h-18 w-full justify-between px-7'>    
        <div className='flex items-center'>
            <h1 className='text-xl font-bold'>Shrisai Logistics</h1>
        </div>
      <ul className='flex gap-4 h-full items-center px-4 text-lg'>
        <li className='flex justify-center items-center h-9 w-20 hover:cursor-pointer hover:-translate-y-0.5 hover:shadow-sm transition-all ease-in-out hover:bg-[#b9baa3]/20 rounded-lg hover:font-semibold'>Home</li>
        <li className='flex justify-center items-center h-9 w-20 hover:cursor-pointer hover:-translate-y-0.5 hover:shadow-sm transition-all ease-in-out hover:bg-[#b9baa3]/20 rounded-lg hover:font-semibold'>About</li>
        <li className='flex justify-center items-center h-9 w-20 hover:cursor-pointer hover:-translate-y-0.5 hover:shadow-sm transition-all ease-in-out hover:bg-[#b9baa3]/20 rounded-lg hover:font-semibold'>Services</li>
        <li className='flex justify-center items-center h-9 w-20 hover:cursor-pointer hover:-translate-y-0.5 hover:shadow-sm transition-all ease-in-out hover:bg-[#b9baa3]/20 rounded-lg hover:font-semibold'>Pricing</li>
        <li className='flex justify-center items-center h-9 w-20 hover:cursor-pointer hover:-translate-y-0.5 hover:shadow-sm transition-all ease-in-out hover:bg-[#b9baa3]/20 rounded-lg hover:font-semibold'>Contact</li>
      </ul>
      <div>
        <motion.button initial={{scale:1}} whileHover={{scale:1.1}} transition={{duration:1}} className='bg-[#b9baa3] text-black py-2 px-4 text-base font-medium rounded-lg cursor-pointer'>Get Started</motion.button>
      </div>
    </div>
  )
}

export default Header
