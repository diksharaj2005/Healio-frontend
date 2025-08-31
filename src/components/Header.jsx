import React, { useRef } from 'react'
import { assets } from '../assets/assets_frontend/assets'
import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { motion } from "framer-motion"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

const Header = () => {
    const navigate = useNavigate()
    const autoplay = useRef(
        Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true })
    )

    return (
        <Carousel
            plugins={[autoplay.current]}
            className="w-full max-w-[1200px] mx-auto relative "
            opts={{ loop: true }}
        >
            <CarouselContent>
                <CarouselItem>
                    <div className='flex flex-col md:flex-row flex-wrap bg-gradient-to-tl from-green-900 via-yellow-200 to-teal-600 rounded-lg px-6 md:px-10 lg:px-20'>


                        <motion.div
                            className='md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]'
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <p className='text-3xl md:text-4xl lg:text-4xl text-white font-semibold leading-tight'>
                                Your Health, Our Priority
                                <br />Book with Confidence
                            </p>

                            <motion.div
                                className='flex flex-col md:flex-row items-center gap-3'
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3, duration: 0.7 }}
                            >
                                <img src={assets.group_profiles} alt="" className='w-20' />
                                <p className='text-xs font-semibold text-gray-800'>
                                    We make healthcare simple, accessible, and reliable.
                                    <br className='hidden sm:block' />
                                    From general check-ups to specialized treatments, our doctors guide you every step.
                                </p>
                            </motion.div>

                            <motion.a
                                href="#speciality"
                                className='flex items-center gap-2 bg-white px-8 py-3 rounded-full text-gray-600 text-sm m-auto md:m-0 hover:scale-105 transition-all duration-300'
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.6, duration: 0.5 }}
                            >
                                Book Appointment <ArrowRight className='w-3' />
                            </motion.a>
                        </motion.div>


                        <motion.div
                            className='md:w-1/2 relative flex justify-center items-end'
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <img
                                className='w-full max-h-[400px] object-contain md:absolute bottom-0 rounded-lg'
                                src={assets.header_img}
                                alt=""
                            />
                        </motion.div>
                    </div>
                </CarouselItem>

                <CarouselItem>
                    <div className='flex flex-col md:flex-row flex-wrap bg-gradient-to-tl from-green-900 via-yellow-200 to-teal-600 rounded-lg px-6 md:px-10 lg:px-20'>


                        <motion.div
                            className='md:w-1/2 flex flex-col items-start justify-center gap-4 py-14 m-auto md:py-[9vw] md:mb-[-30px]'
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <p className='text-3xl md:text-4xl lg:text-4xl text-white font-semibold leading-tight'>
                                More Than Doctors, We’re Your Health Partners.
                            </p>

                            <motion.div
                                className='flex flex-col md:flex-row items-center gap-3'
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3, duration: 0.7 }}
                            >
                                <img src={assets.group_profiles} alt="" className='w-20' />
                                <p className='text-xs font-semibold text-gray-800'>
                                    The bridge between you and better health.
                                    <br className='hidden sm:block' />
                                    Smart healthcare, trusted by many.
                                </p>
                            </motion.div>

                            <motion.a
                                href=""
                                className='flex items-center gap-2 bg-white px-8 py-3 rounded-full text-gray-600 text-sm m-auto md:m-0 hover:scale-105 transition-all duration-300'
                                onClick={() => navigate('/about')}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.6, duration: 0.5 }}
                            >
                                Know More <ArrowRight className='w-3' />
                            </motion.a>
                        </motion.div>


                        <motion.div
                            className='md:w-1/2 relative flex justify-center items-end'
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <img
                                className='w-full max-h-[500px] object-contain md:absolute bottom-0 rounded-lg'
                                src={assets.carouselimage2}
                                alt=""
                            />
                        </motion.div>
                    </div>
                </CarouselItem>
            </CarouselContent>


            <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full shadow p-2" />
            <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full shadow p-2" />
        </Carousel>
    )
}

export default Header
