import React from 'react'
import { specialityData } from '../assets/assets_frontend/assets'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const SpecialityMenu = () => {
    return (
        <div id='speciality' className='flex flex-col items-center gap-4 py-16 text-gray-600'>

      
            <motion.h1
                initial={{ x: -200, rotate: -45, opacity: 0 }}
                whileInView={{ x: 0, rotate: 0, opacity: 1 }}
                transition={{ duration: 0.8, type: "spring" }}
                viewport={{ amount: 0.4 }}
                className='text-3xl font-medium text-green-800'
            >
                Find By Speciality
            </motion.h1>

     
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: [0, 1, 0, 1] }}
                transition={{ duration: 1.5 }}
                viewport={{ amount: 0.5 }}
                className='sm:w-1/3 text-center text-sm'
            >
                Every health concern deserves expert attention. Explore specialists across every field, all in one place.
            </motion.p>

            <div className='flex sm:justify-center gap-4 pt-5 overflow-scroll w-full'>
                {specialityData.map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ amount: 0.2 }}
                    >
                        <Link
                            className='flex flex-col items-center text-xs cursor-pointer flex-shrink-0 hover:translate-y-[-10px] transition-all duration-500'
                            onClick={() => scrollTo(0, 0)}
                            to={`/doctors/${item.speciality}`}
                        >
                            <img src={item.image} alt="" className='w-16 sm:w-24 mb-2' />
                            <p>{item.speciality}</p>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default SpecialityMenu
