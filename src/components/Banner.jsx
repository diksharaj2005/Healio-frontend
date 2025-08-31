import React from 'react'
import { Button } from './ui/button'
import { assets } from '../assets/assets_frontend/assets'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const Banner = () => {
  const navigate = useNavigate()

  return (
    <motion.div
      className='flex bg-gradient-to-b from-[#fafafa] via-[#fefbc1] to-green-500 rounded-lg px-6 sm:px-10 md:px-14 lg:px-12 my-20 md:mx-10 shadow-lg overflow-hidden'
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      viewport={{ amount: 0.2 }}
    >

      <div className='flex-1 py-8 sm:py-10 md:py-16 lg:py-24 lg:pl-5'>
        <motion.div
          className='text-xl sm:text-2xl md:text-3xl lg:text-5xl font-bold text-green-900 text-shadow-md text-shadow-teal-300'
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ amount: 0.2 }}
        >
          <p>Book Appointment</p>
          <p className='mt-4 md:text-2xl'>Trusted Care, From 100+ Qualified Doctors</p>
        </motion.div>

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ amount: 0.2 }}
        >
          <Button
            onClick={() => {
              navigate('/login')
              scrollTo(0, 0)
            }}
            className="bg-gradient-to-br from-teal-500 via-yellow-300 to-green-500 
              text-black font-semibold text-sm sm:text-base 
              px-8 py-3 rounded-full mt-6 
              border border-black shadow-md
              transition-all duration-300 ease-in-out 
              hover:scale-105 hover:shadow-xl 
              hover:from-green-400 hover:via-teal-500 hover:to-green-900 
              hover:text-white cursor-pointer"
          >
            Create Account
          </Button>
        </motion.div>
      </div>


      <motion.div
        className='hidden md:block md:w-1/2 lg:w-[370px] relative'
        initial={{ x: 100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        viewport={{ amount: 0.2 }}
      >
        <img
          className='w-full absolute border-0 right-0 max-w-md'
          src={assets.appointment_img}
          alt=""
        />
      </motion.div>
    </motion.div>
  )
}

export default Banner
