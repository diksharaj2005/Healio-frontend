import React from 'react'
import { assets } from '../assets/assets_frontend/assets'
import { motion } from 'framer-motion'

const About = () => {
    return (
        <div>
            {/* Heading */}
            <motion.div
                className='text-center text-2xl pt-10 text-gray-500'
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ amount:0.2 }}
            >
                <p className='text-emerald-600 font-bold'>
                    ABOUT <span className='text-emerald-600 font-bold'>US</span>
                </p>
            </motion.div>

            {/* About Section */}
            <div className='flex my-10 flex-col md:flex-row gap-10'>
                <motion.img
                    className='w-full md:max-w-[360px]'
                    src={assets.about_image}
                    alt=""
                    initial={{ opacity: 0, x: -80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ amount:0.3 }}
                />

                <motion.div
                    className='flex flex-col justify-center gap-5 md:w-2/4 text-sm text-gray-800'
                    initial={{ opacity: 0, x: 80 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                    viewport={{amount:0.3 }}
                >
                    <p>
                        Welcome to <span className='font-semibold text-green-700'>Helio</span>, your trusted companion for seamless healthcare management. We’re here to make your journey to better health simpler, smarter, and stress-free. At <span className='font-semibold text-green-700'>Helio</span>, we understand how overwhelming it can be to schedule appointments, track medical records, and stay on top of your wellness. That’s why we bring everything together in one place — so you can focus on what truly matters: your health and peace of mind.
                    </p>
                    <p>
                        <span className='font-semibold text-green-700'>Helio</span> is dedicated to redefining healthcare through technology and innovation. Our mission is to create a platform that not only keeps pace with medical advancements but also makes healthcare more accessible, intuitive, and reliable for everyone. Whether you’re scheduling your very first appointment or managing long-term care, <span className='font-semibold text-green-700'>Helio</span> is by your side — empowering you with convenience, confidence, and care at every step.
                    </p>

                    <b className='text-gray-950'>Our Vision</b>
                    <p>
                        At <span className='font-semibold text-green-700'>Helio</span>, our vision is to transform the way people experience healthcare — simple, seamless, and stress-free. We are committed to bridging the gap between patients and healthcare providers, ensuring that quality care is always within your reach, exactly when you need it most.
                    </p>
                </motion.div>
            </div>

         
            <motion.div
                className='text-xl my-5'
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ amount:0.4 }}
            >
                <p className='text-gray-600 font-semibold'>
                    WHY <span className='text-gray-950 font-extrabold'>CHOOSE US</span>
                </p>
            </motion.div>

         
            <div className='flex flex-col md:flex-row mb-20'>
                {[
                    { title: "Effeciency:", text: "Streamlined appointment scheduling that fits into your busy lifestyle" },
                    { title: "Convenience:", text: "Access to a network of trusted healthcare professionals in your area." },
                    { title: "Personalization:", text: "Tailored recommendations and reminders to help you stay on top of your health" }
                ].map((item, index) => (
                    <motion.div
                        key={index}
                        className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-gradient-to-br hover:to-emerald-500 transition-all duration-500 text-gray-600 cursor-pointer'
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        viewport={{ amount:0.5}}
                        whileHover={{ scale: 1.05 }}
                    >
                        <b>{item.title}</b>
                        <p>{item.text}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default About
