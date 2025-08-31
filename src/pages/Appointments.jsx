import React, { useContext, useEffect, useState } from 'react'
import { data, useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets_frontend/assets'
import { Button } from '../components/ui/button'
import RelatedDoctors from '../components/RelatedDoctors'
import { motion } from 'framer-motion'
import { toast } from 'react-toastify'
import axios from 'axios'

const Appointments = () => {
    const { docId } = useParams()
    const { doctors, currencySymbol, backendUrl, token, getDoctorsData } = useContext(AppContext)
    const daysOfWeek = ['SUN', 'MON', 'TUES', 'WED', 'THUR', 'FRI', 'SAT']
    const [docInfo, setDocInfo] = useState()
    const [docSlots, setDocSlots] = useState([])
    const [slotIndex, setSlotIndex] = useState(0)
    const [slotTime, setSlotTime] = useState('')
    const navigate = useNavigate()

    const fetchDoctorInfo = async () => {
        const docInfo = doctors.find(doc => doc._id === docId)
        setDocInfo(docInfo)
    }

    const getAvailableSlot = async () => {
        setDocSlots([])
        let today = new Date()
        for (let i = 0; i < 7; i++) {
            let currentDate = new Date(today)
            currentDate.setDate(today.getDate() + i)

            let endTime = new Date()
            endTime.setDate(today.getDate() + i)
            endTime.setHours(21, 0, 0, 0)

            if (today.getDate() === currentDate.getDate()) {
                currentDate.setHours(currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10)
                currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0)
            } else {
                currentDate.setHours(10)
                currentDate.setMinutes(0)
            }

            let timeSlots = []
            while (currentDate < endTime) {
                let formattedTime = currentDate.toLocaleString([], { hour: '2-digit', minute: '2-digit' })



                let day = currentDate.getDate()
                let month = currentDate.getMonth()+1
                let year = currentDate.getFullYear()

                const slotDate = day+'_'+month+'_'+year
                const slotTime = formattedTime

                const isSlotAvailable = docInfo.slots_booked[slotDate] && docInfo.slots_booked[slotDate].includes(slotTime)?false:true

                if(isSlotAvailable){
                    timeSlots.push({
                        datetime: new Date(currentDate),
                        time: formattedTime
                    })

                }


                currentDate.setMinutes(currentDate.getMinutes() + 30)
            }
            setDocSlots(prev => ([...prev, timeSlots]))
        }
    }

    useEffect(() => {
        fetchDoctorInfo()
    }, [doctors, docId])

    useEffect(() => {
        getAvailableSlot()
    }, [docInfo])


    const bookAppointment = async () => {
        if (!token) {
            toast.warn("Login to book appointment");
            return navigate('/login')
        }
        try {
            const date = docSlots[slotIndex][0].datetime

            let day = date.getDate()
            let month = date.getMonth() + 1
            let year = date.getFullYear()

            const slotDate = day + '_' + month + '_' + year
            // console.log(slotDate)

            const {data}= await axios.post(backendUrl+'/api/user/book-appointment',{docId,slotDate,slotTime},{headers:{token}})

            if(data.success){
                toast.success(data.message)
                getDoctorsData()
                navigate('/my-appointments')
            }else{
                toast.error(data.message)
            }

        } catch (error) {
console.log(error)
toast.error(error.message)
        }
    }


    return docInfo && (
        <div>
            <div className='flex flex-col sm:flex-row gap-4'>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <img
                        className='bg-gradient-to-t from-green-700 w-full sm:max-w-72 rounded-lg'
                        src={docInfo.image}
                        alt="doctorImage"
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className='flex-1 border border-gray-400 rounded-lg p-8 py-7 bg-white mx-2 sm:mx-0 mt-[80px] sm:mt-0'
                >
                    <p className='flex items-center gap-2 text-2xl font-medium text-gray-900 '>
                        {docInfo.name}
                        <img className='w-5' src={assets.verified_icon} alt="" />
                    </p>
                    <div className='flex items-center gap-2 text-sm mt-1 text-gray-600'>
                        <p>{docInfo.degree} - {docInfo.speciality}</p>
                        <button className='py-0.5 px-2 border border-gray-300 text-sm rounded-full'>{docInfo.experience}</button>
                    </div>

                    <div>
                        <p className='flex items-center gap-1 text-sm text-gray-900 font-medium mt-3'>
                            About <img src={assets.info_icon} alt="" />
                        </p>
                        <p className='text-sm text-gray-900 max-w-[700px] mt-1'>{docInfo.about}</p>
                    </div>
                    <p className='text-gray-500 font-medium mt-3'>
                        Appointment fee: <span className='text-gray-600'>{currencySymbol}{docInfo.fees}</span>
                    </p>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className='sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700'
            >
                <p>Booking Slots</p>
                <div className='flex gap-3 items-center w-full overflow-x-scroll mt-4'>
                    {docSlots.length > 0 && docSlots.map((item, index) => {
                        if (!item[0]) return null;
                        return (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setSlotIndex(index)}
                                className={`text-center py-6 min-w-16 rounded-full cursor-pointer ${slotIndex === index
                                    ? 'bg-green-600 text-white'
                                    : 'border border-gray-300'
                                    }`}
                            >
                                <p>{item[0] && daysOfWeek[item[0].datetime.getDay()]}</p>
                                <p>{item[0] && item[0].datetime.getDate()}</p>
                            </motion.div>
                        );
                    })}
                </div>

                <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4'>
                    {docSlots.length > 0 && docSlots[slotIndex].map((item, index) => (
                        <motion.p
                            key={index}
                            onClick={() => setSlotTime(item.time)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer ${item.time === slotTime
                                ? 'bg-green-600 text-white'
                                : 'border border-gray-300 text-gray-400'
                                }`}
                        >
                            {item.time.toLowerCase()}
                        </motion.p>
                    ))}
                </div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button className='bg-gradient-to-t from-green-600 to-teal-700 rounded-full text-white text-sm font-light my-6 cursor-pointer'
                        onClick={bookAppointment}>
                        Book an Appointment
                    </Button>
                </motion.div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
            >
                <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
            </motion.div>
        </div>
    )
}

export default Appointments
