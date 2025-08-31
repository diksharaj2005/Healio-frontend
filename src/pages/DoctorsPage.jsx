import { motion } from 'framer-motion'
import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const DoctorsPage = () => {
    const { speciality } = useParams()
    const [filterDoctor, setFilterDoctor] = useState([])
    const [showFilter, setShowFilter] = useState(false)
    const { doctors } = useContext(AppContext)
    const navigate = useNavigate()

    const applyFilter = () => {
        if (speciality) {
            setFilterDoctor(doctors.filter(doc =>
                doc.speciality === speciality
            ))
        } else {
            setFilterDoctor(doctors)
        }
    }

    useEffect(() => {
        applyFilter()
    }, [doctors, speciality])

    return (
        <div>
            <motion.p
                className='text-gray-700'
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                Browse throgh the doctors specialist.
            </motion.p>

            <div className='flex flex-col sm:flex-row item-start gap-5 mt-5'>
                <button className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${showFilter?'bg-emerald-900 text-white':''}`} onClick={()=>setShowFilter(prev=>!prev)}>Filters</button>
             
                <motion.div
                    className={` flex-col gap-4 text-sm text-gray-60 ${showFilter?'flex':'hidden sm:flex'}`}
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <p
                        onClick={() =>
                            speciality === 'General physician'
                                ? navigate('/doctors')
                                : navigate('/doctors/General physician')
                        }
                        className={`w-[94vw sm:w-auto] pl-3 py-1.5 pr-16 border rounded cursor-pointer transition-all
    ${speciality === 'General physician'
                                ? 'bg-green-100 border-green-500 text-green-600 font-medium'
                                : 'border-gray-300 text-gray-700 hover:bg-green-50 hover:text-green-600 hover:border-green-400'
                            }
  `}
                    >
                        General Physician
                    </p>

                    <p
                        onClick={() =>
                            speciality === 'Gynecologist'
                                ? navigate('/doctors')
                                : navigate('/doctors/Gynecologist')
                        }
                        className={`w-[94vw sm:w-auto] pl-3 py-1.5 pr-16 border rounded cursor-pointer transition-all
    ${speciality === 'Gynecologist'
                                ? 'bg-green-100 border-green-500 text-green-600 font-medium'
                                : 'border-gray-300 text-gray-700 hover:bg-green-50 hover:text-green-600 hover:border-green-400'
                            }
  `}
                    >
                        Gynecologist
                    </p>

                    <p
                        onClick={() =>
                            speciality === 'Dermatologist'
                                ? navigate('/doctors')
                                : navigate('/doctors/Dermatologist')
                        }
                        className={`w-[94vw sm:w-auto] pl-3 py-1.5 pr-16 border rounded cursor-pointer transition-all
    ${speciality === 'Dermatologist'
                                ? 'bg-green-100 border-green-500 text-green-600 font-medium'
                                : 'border-gray-300 text-gray-700 hover:bg-green-50 hover:text-green-600 hover:border-green-400'
                            }
  `}
                    >
                        Dermatologist
                    </p>

                    <p
                        onClick={() =>
                            speciality === 'Pediatricians'
                                ? navigate('/doctors')
                                : navigate('/doctors/Pediatricians')
                        }
                        className={`w-[94vw sm:w-auto] pl-3 py-1.5 pr-16 border rounded cursor-pointer transition-all
    ${speciality === 'Pediatricians'
                                ? 'bg-green-100 border-green-500 text-green-600 font-medium'
                                : 'border-gray-300 text-gray-700 hover:bg-green-50 hover:text-green-600 hover:border-green-400'
                            }
  `}
                    >
                        Pediatricians
                    </p>

                    <p
                        onClick={() =>
                            speciality === 'Neurologist'
                                ? navigate('/doctors')
                                : navigate('/doctors/Neurologist')
                        }
                        className={`w-[94vw sm:w-auto] pl-3 py-1.5 pr-16 border rounded cursor-pointer transition-all
    ${speciality === 'Neurologist'
                                ? 'bg-green-100 border-green-500 text-green-600 font-medium'
                                : 'border-gray-300 text-gray-700 hover:bg-green-50 hover:text-green-600 hover:border-green-400'
                            }
  `}
                    >
                        Neurologist
                    </p>

                    <p
                        onClick={() =>
                            speciality === 'Gastroenterologist'
                                ? navigate('/doctors')
                                : navigate('/doctors/Gastroenterologist')
                        }
                        className={`w-[94vw sm:w-auto] pl-3 py-1.5 pr-16 border rounded cursor-pointer transition-all
    ${speciality === 'Gastroenterologist'
                                ? 'bg-green-100 border-green-500 text-green-600 font-medium'
                                : 'border-gray-300 text-gray-700 hover:bg-green-50 hover:text-green-600 hover:border-green-400'
                            }
  `}
                    >
                        Gastroenterologist
                    </p>
                </motion.div>

            
                <motion.div
                    className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4  gap-y-6'
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    {filterDoctor.map((item, index) => (
                        <motion.div
                            key={index}
                            onClick={() => navigate(`/book_appointment/${item._id}`)}
                            className="border border-yellow-400 rounded-xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-all duration-500"
                            initial={{ opacity: 0, scale: 0.85 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            viewport={{ amount: 0.1 }}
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
            </div>
        </div>
    )
}

export default DoctorsPage
