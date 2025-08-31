import React from 'react'
import logo from '../assets/helioLogo.png'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const Footer = () => {
    return (
        <motion.div 
            className='md:mx-10 bg-gradient-to-t from-green-100 rounded-md px-5'
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false, amount: 0.2 }}
        >
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: false }}
                >
                    <img src={logo} alt="" className='w-20 mb-3' />
                    <p className='w-full md:w-2/3 text-green-900 leading-6'>
                        At Healio, we connect you with trusted and qualified doctors to make healthcare simple, fast, and reliable. Book appointments with ease and get the care you deserve anytime, anywhere.
                    </p>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: false }}
                >
                    <p className='text-xl font-medium mb-5 text-green-800'>COMPANY</p>
                    <ul className='flex flex-col gap-2 text-gray-700'>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/contact">Contact Us</Link></li>
                        <li>Privacy Policy</li>
                    </ul>
                </motion.div>

                <motion.div 
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    viewport={{ once: false }}
                >
                    <p className='text-xl font-medium mb-5 text-green-800'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-2 text-gray-700'>
                        <li><a href="tel:+12704567890">+1-270-456-7890</a></li>
                        <li><a href="mailto:test1234@gmail.com">test1234@gmail.com</a></li>
                    </ul>
                </motion.div>
            </div>

            <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
                viewport={{ once: false }}
            >
                <hr className='border-black border-1'/>
                <p className='pt-5 text-sm text-center'>
                    &copy;2025 <span className='font-bold bg-gradient-to-r from-yellow-500 to-green-600 bg-clip-text text-transparent'>Healio</span> - All Rights Reserved.
                </p>
                <p className='font-extrabold text-green-800 text-sm text-center'>Made by Diksha ✨</p>
            </motion.div>
        </motion.div>
    )
}

export default Footer
