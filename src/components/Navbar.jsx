import React, { useContext, useState } from 'react'
import heliologo from '../assets/helioLogo.png'
import { NavLink, useNavigate } from 'react-router-dom'
import { Button } from "@/components/ui/button"
import { ChevronDown } from 'lucide-react'
import { assets } from '../assets/assets_frontend/assets'
import { motion } from "framer-motion"
import { AppContext } from '../context/AppContext'

const Navbar = () => {
    const navigate = useNavigate();

    const { token, setToken, userData } = useContext(AppContext)
    const [menu, setMenu] = useState(false)

    const logout = () => {
        setToken(false)
        localStorage.removeItem('token')
    }


    const navItemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i) => ({
            opacity: 1,
            y: 0,
            transition: { delay: i * 0.5, duration: 0.4 }
        })
    }

    return (
        <motion.div
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className='flex items-center justify-between text-sm py-2 px-2 mb-3 border-b border-b-gray-400 shadow-[0_4px_4px_-2px_rgba(156,163,175,0.5)]'
        >

            <motion.img
                onClick={() => navigate('/')}
                src={heliologo}
                alt="logo"
                className='h-15 w-15 cursor-pointer'
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ type: "spring", stiffness: 200 }}
            />

            <ul className='hidden md:flex items-start gap-5 text-md font-bold'>
                {[
                    { path: '/', label: "HOME" },

                    { path: "/doctors", label: "OUR DOCTORS" },
                    { path: "/about", label: "ABOUT" },
                    { path: '/contact', label: "CONTACT" }
                ].map((link, i) => (
                    <motion.li
                        key={link.path}
                        custom={i}
                        initial="hidden"
                        animate="visible"
                        variants={navItemVariants}
                        className="relative list-none"
                    >
                        <NavLink to={link.path} className="relative py-1 block">
                            {({ isActive }) => (
                                <span className="relative flex flex-col items-center">
                                    <span className="bg-gradient-to-l from-teal-500 to-green-800 bg-clip-text text-transparent">
                                        {link.label}
                                    </span>


                                    {isActive && (
                                        <motion.hr
                                            className="absolute bottom-0 border-none outline-none h-0.5 bg-teal-900"
                                            initial={{ width: 0 }}
                                            animate={{ width: "60%" }}
                                            exit={{ width: 0 }}
                                            transition={{ duration: 0.4 }}
                                            style={{ left: "20%" }}
                                        />
                                    )}
                                </span>
                            )}
                        </NavLink>
                    </motion.li>
                ))}
            </ul>

            <div className='flex items-center gap-2'>
                {token && userData ? (
                    <div className='flex items-center gap-2 cursor-pointer group relative'>
                        <motion.img
                            src={userData.image}
                            alt="profile"
                            className='w-9 rounded-full'
                            whileHover={{ scale: 1.5 }}
                        />
                        <ChevronDown className='w-4' />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: -5 }}
                            whileHover={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.2 }}
                            className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-700 z-50 hidden group-hover:block md:block'
                        >
                            <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4 shadow-lg'>
                                <p onClick={() => navigate('myprofile')} className='hover:text-teal-700 hover:bg-gray-200 hover:rounded-full hover:px-1'>My Profile</p>
                                <p onClick={() => navigate('my-appointments')} className='hover:text-teal-700 hover:bg-gray-200 hover:rounded-full hover:px-1'>My Appointment</p>
                                <p onClick={logout} className='hover:text-teal-700 hover:bg-gray-200 hover:rounded-full hover:px-1'>Log Out</p>
                            </div>
                        </motion.div>
                    </div>
                ) : (
                    <motion.div whileHover={{ scale: 1.05 }}>
                        <Button
                            onClick={() => navigate('/login')}
                            className="bg-gradient-to-t from-yellow-200 to-green-700 text-black cursor-pointer hover:from-blue-700 hover:to-gray-100 hover:text-black transition-all shadow-md transform hover:scale-105 rounded-full hidden md:block"
                        >
                            Create Account
                        </Button>
                    </motion.div>
                )}
                <img className='w-6 md:hidden' src={assets.menu_icon} onClick={() => setMenu(true)} />

                <div className={`${menu ? 'fixed w-full' : 'h-0 w-0'} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all `}>
                    <div className='flex items-center justify-between px-5 py-6'>
                        <img className='w-25 h-25' src={heliologo} alt="" />
                        <img className='w-7' src={assets.cross_icon} alt="" onClick={() => setMenu(false)} />
                    </div>
                    <ul className='flex flex-col items-center gap-3 mt-5 px-5 text-3xl font-medium'>
                        <NavLink onClick={() => setMenu(false)} to='/'>
                            <p className='px-4 py-2 rounded-full inline-block'>Home</p>
                        </NavLink >
                        <NavLink onClick={() => setMenu(false)} to='/doctors'>
                            <p className='px-4 py-2 rounded-full inline-block'>Our Doctors</p>
                        </NavLink>
                        <NavLink onClick={() => setMenu(false)} to='/about'>
                            <p className='px-4 py-2 rounded-full inline-block'>About</p>
                        </NavLink>
                        <NavLink onClick={() => setMenu(false)} to='/contact'>
                            <p className='px-4 py-2 rounded-full inline-block'>Contact</p>
                        </NavLink>
                    </ul>
                </div>
            </div>
        </motion.div>
    )
}

export default Navbar
