"use client"
import React from 'react'
import { HiArrowUpRight } from "react-icons/hi2";
import { motion } from "motion/react"
import Image from "next/image";



function HomePage() {
  return (
    <div>
      <div className='relative h-screen w-full'>
        
        <Image className='absolute w-full h-full top-0 left-0 object-cover' src="/truck.jpg" alt="bg-logistics" fill={true}></Image>

        {/* Dark overlay */}
        <div className="h-full w-full absolute inset-0 bg-black/30 z-10"></div>

        {/*heading*/}
        <div className="px-6">
            <motion.p initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: "easeInOut" }} className='absolute top-15 right-0 text-right z-20 text-2xl font-medium max-w-2xl px-6'>At Shrisai Logistics, we simplify supply chain management with reliable transport, warehousing, and smart logistics solutions tailored for your business.</motion.p>
            <div className='absolute bottom-30 z-20'>
                <motion.h1 initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease: "easeInOut" }} className='text-[100px] leading-snug font-black '>Delivering Trust Every Mile</motion.h1>
                <motion.button initial={{opacity:0, y:50}} animate={{ opacity:1, y:0 }} transition={{ duration: 1, ease: "easeInOut" }}  className='flex gap-2 items-center bg-[#b9baa3] text-black py-3 px-3 text-xl font-medium rounded-lg'>Explore Services<span className='items-center text-xl'><HiArrowUpRight /></span></motion.button>
            </div>
        </div>
        


      </div>
    </div>
  )
}

export default HomePage