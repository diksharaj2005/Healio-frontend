import React, { useContext, useEffect, useState } from 'react'
import { Button } from '../components/ui/button'
import { AppContext } from '../context/AppContext'
import axios from'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const UserLogin = () => {

const [state, setState] = useState('Sign Up')
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [name, setName] = useState('')
const navigate = useNavigate()

const{token,backendUrl,setToken}=useContext(AppContext)

const onSubmitHandler = async(event)=>{
    event.preventDefault()
try {
    if(state === 'Sign Up'){
        const {data} = await axios.post(backendUrl+'/api/user/register',{name,email,password})
        if(data.success){
            localStorage.setItem('token',data.token)
            setToken(data.token)
        }
        else{
            toast.error(data.message)
        }
    }
    else{
        const {data}= await axios.post(backendUrl+"/api/user/login",{email,password})
        if(data.success){
            localStorage.setItem('token',data.token)
            setToken(data.token)
        }
        else{
            toast.error(data.message)
        }
    }
} catch (error) {
    console.log(error)
    toast.error(error.message)
}
}

useEffect(() => {
  if(token){
navigate('/')
window.scrollTo(0,0)
  }
}, [token])


    return (
        <div>
<form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
    <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border border-emerald-500 rounded-xl  text-zinc-700 text-sm shadow-lg shadow-gray-600'>
        <p className='text-2xl font-semibold'>{state === 'Sign Up'?"Create Account":"Login"}</p>
        <p >Please {state === 'Sign Up'?"sign up":"log in"} to book appointment</p>
        {state === 'Sign Up'&&  <div className='w-full'>
            <p>Full Name</p>
            <input  className='border border-zinc-300 rounded w-full p-2 mt-1' type="text" value={name} onChange={(e)=>setName(e.target.value)}/>
        </div> }
       
        <div className='w-full'>
            <p>Email</p>
            <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
        </div>
        <div className='w-full'>
            <p>Password</p>
            <input  className='border border-zinc-300 rounded w-full p-2 mt-1' type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>
        </div>
        <Button type='submit' className='bg-gradient-to-bl from-emerald-400 to-teal-800 w-full text-base cursor-pointer hover:from-black hover:to-gray-500 hover:text-white'>{state === 'Sign Up'?"Create Account":"Login"}</Button>


        {state==='Sign Up'? 
        <p>Alredy have an account? <span
        onClick={()=>setState('Login')} className='text-green-800 underline cursor-pointer'>Login here</span></p>:
        <p>Create an new account? <span 
         onClick={()=>setState('Sign Up')} 
        className='text-green-800 underline cursor-pointer'>Click here</span></p>}
    </div>

</form>
        </div>
    )
}

export default UserLogin