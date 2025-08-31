import React from 'react'
import { assets } from '../assets/assets_frontend/assets'
import { motion } from 'framer-motion'

const Contact = () => {
    return (
        <div>
      
            <motion.div
                className='text-center text-2xl pt-10 text-gray-700'
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{amount:0.3 }}
            >
                <p>CONTACT <span className='text-emerald-950 font-bold'>US</span></p>
            </motion.div>

         
            <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm'>
                <motion.img
                    className='w-full md:max-w-[360px]'
                    src={assets.contact_image}
                    alt=""
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{amount:0.3 }}
                />

                <motion.div
                    className='flex flex-col justify-center items-start gap-6'
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    viewport={{ amount:0.3}}
                >
                    <p className='text-lg font-semibold text-green-700'>Our OFFICE</p>
                    <p className=' text-gray-500'>
                        54709 Willms Station <br />
                        Suite 350, Washington, USA
                    </p>
                    <p className=' text-gray-500'>
                        Tel: (415) 555-0132
                        <br />Email: healio@gmail.com
                    </p>
                    <p className='text-lg font-semibold text-green-700'>Careers at PRESCRIPTO</p>
                    <p className='text-gray-500'>Learn more about our teams and job openings.</p>

                    <motion.button
                        className='border border-gray-900 px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        Explore Jobs
                    </motion.button>
                </motion.div>
            </div>
        </div>
    )
}

export default Contact
