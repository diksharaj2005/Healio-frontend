import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets_frontend/assets'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

const MyProfile = () => {
    const { userData, setUserData, token, backendUrl, loadUserProfileData } = useContext(AppContext)

    const [isEdit, setIsEdit] = useState(false)
    const [image, setImage] = useState(false)

    const updateUserProfileData = async () => {
        try {
            const formData = new FormData()
            formData.append('name', userData.name)
            formData.append('phone', userData.phone)
            formData.append('address', JSON.stringify(userData.address))
            formData.append('gender', userData.gender)
            formData.append('dob', userData.dob)

            image && formData.append('image', image)

            const {data} = await axios.post(backendUrl+'/api/user/update-profile',formData,{headers:{token}})

            if(data.success){
            toast.success(data.message)
              await  loadUserProfileData()
              setIsEdit(false)
              setImage(false)
            }
            else{
                toast.error(data.message)
            }

        } catch (error) {
console.log(error);
toast.error(error.message)

        }
    }

    return userData && (
        <div className='max-w-lg flex flex-col gap-2 text-sm'>
            {
                isEdit ?
                    <label htmlFor="image">
                        <div className='inline-block relative cursor-pointer'>
                            <img className='w-36 rounded opacity-75' src={image ? URL.createObjectURL(image) : userData.image} alt="" />
                            <img className='w-10 absolute bottom-12 right-12'
                                src={image ? "" : assets.upload_icon} alt="" />
                        </div>
                        <input onChange={(e) => setImage(e.target.files[0])} type="file" id='image' hidden />
                    </label> :
                    <img className='w-36 rounded-lg' src={userData.image} alt="" />
            }

            {
                isEdit ? <input className='bg-gray-50 text-3xl border  border-black font-medium max-w-60 mt-4' type="text" value={userData.name}
                    onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))} /> : <p className='font-medium text-3xl text-neutral-900 mt-4'
                    >{userData.name}</p>
            }
            <hr className="bg-zinc-700 h-[1px] border-none drop-shadow-[0_4px_6px_rgba(0,0,0,0.8)]" />


            <div>
                <p className='text-neutral-500 underline mt-3'>CONTACT INFORMATION</p>
                <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
                    <p className='font-medium'>Email id:</p>
                    {
                        isEdit ? <input type="email" value={userData.email}
                            onChange={(e) => setUserData(prev => ({ ...prev, email: e.target.value }))} className='text-gray-500 border border-black' /> : <p
                                className='text-blue-500'>{userData.email}</p>
                    }
                    <p className='font-medium'>Phone:</p>
                    {
                        isEdit ? <input type="phone" value={userData.phone}
                            onChange={(e) => setUserData(prev => ({ ...prev, phone: e.target.value }))}
                            className='text-gray-500 max-w-52 border border-black' /> : <p
                                className='text-blue-500'>{userData.phone}</p>
                    }

                    <p className='font-medium'>Address:</p>
                    {
                        isEdit ? <p>
                            <input
                                className='text-gray-500 border border-black' onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))}
                                value={userData.address.line1}
                                type="text" />
                            <br />
                            <input
                                className='text-gray-500  border border-black' onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))}
                                value={userData.address.line2} type="text" />
                        </p> : <p className='text-gray-600'>
                            {userData.address.line1}
                            <br />
                            {userData.address.line2}
                        </p>
                    }
                </div>
            </div>
            <div>
                <p className='text-neutral-500 underline mt-3'>Basic Information</p>
                <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
                    <p className='font-medium'>Gender:</p>
                    {
                        isEdit ? <select className='max-w-20 bg-gray-100 border border-black'
                            onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))} value={userData.gender}>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select> : <p
                            className='text-gray-500'>{userData.gender}</p>
                    }
                    <p className='font-medium'>Birthday:</p>
                    {
                        isEdit ? <input type="date"
                            className='max-w-28 bg-gray-200 border border-black' onChange={(e) => setUserData(prev => ({ ...prev, dob: e.target.value }))} value={userData.dob} /> : <p>{userData.dob}</p>
                    }
                </div>
            </div>

            <div className='mt-10'>
                {isEdit ?
                    <button className='border-2 border-emerald-800 px-8 py-2 rounded-full hover:bg-teal-800 cursor-pointer hover:text-white transition-all' onClick={updateUserProfileData}>Save Information</button> : <button
                        className='border-2 border-emerald-800 px-8 py-2 rounded-full hover:bg-teal-800 cursor-pointer hover:text-white transition-all' onClick={() => setIsEdit(true)}>Edit</button>}
            </div>
        </div>
    )
}

export default MyProfile