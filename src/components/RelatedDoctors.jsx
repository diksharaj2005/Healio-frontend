import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from './ui/button'
const RelatedDoctors = ({ docId, speciality }) => {
    const { doctors } = useContext(AppContext)
    const [relDoc, setRelDoc] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        if (doctors.length > 0 && speciality) {
            const doctorsData = doctors.filter((doc) => doc.speciality === speciality && doc._id !== docId)
            setRelDoc(doctorsData)
        }
    }, [doctors, speciality, docId])



    return (
      <div className="flex flex-col items-center gap-4 my-16 text-teal-900 md:mx-10">
    
      <motion.h1
        className="text-3xl font-bold"
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ amount:0.2}}
      >
        Related Doctors
      </motion.h1>

   
      <motion.p
  className="sm:w-1/3 text-center text-sm text-gray-800"
  initial={{ x: 100, opacity: 0 }}
  whileInView={{ x: 0, opacity: 1 }}
  viewport={{ viewport:0.2 }}
  animate={{
    opacity: [0, 1, 0.3, 1], 
  }}
  transition={{
    duration: 2,
    ease: "easeInOut",
    delay: 0.2,
  }}
>
  Find care that truly cares — connect with doctors you can trust
</motion.p>


   <motion.div
  className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pt-5 gap-y-6 sm:px-0"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
  viewport={{ amount: 0.05 }}
>
  {relDoc.slice(0, 5).map((item, index) => (
    <motion.div
      key={index}
      onClick={() => {navigate(`/book_appointment/${item._id}`);scrollTo(0,0)}}
      className="border border-yellow-400 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-500"
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.005 }}
viewport={{ amount: 0.05 }}
    >
      <img
        src={item.image}
        alt=""
        className="w-full object-cover bg-gradient-to-b to-blue-200"
      />
      <div className="p-4">
        <div className={`flex items-center gap-2 text-sm text-center  ${item.available?'text-green-500':'text-gray-500'}`}>
          <p className={`w-2 h-2
            ${item.available?'bg-green-600':'bg-gray-500'}  rounded-full`}></p>
          <p>{
        item.available?'Available':'Not Available'}</p>
        </div>
        <p className="text-gray-900 text-lg font-medium">{item.name}</p>
        <p className="text-gray-600 text-sm">{item.speciality}</p>
      </div>
    </motion.div>
  ))}
</motion.div>



      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ amount:0.2 }}
      >
        <Button
          onClick={() => {
            navigate("/doctors");
            window.scrollTo(0, 0);
          }}
          className="bg-gradient-to-b to-teal-300 text-sm font-bold px-12 py-3 rounded-full mt-10 text-green-900 hover:text-white cursor-pointer"
        >
          more
        </Button>
      </motion.div>
    </div>
    )
}

export default RelatedDoctors