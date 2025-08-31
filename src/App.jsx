import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import MyAppointments from './pages/MyAppointments'
import DoctorsPage from './pages/DoctorsPage'
import MyProfile from './pages/MyProfile'
import UserLogin from './pages/UserLogin'
import Appointments from './pages/Appointments'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { ToastContainer, toast } from 'react-toastify';

const App = () => {
  return (
    <div className='mx-4 sm:mx-[10%]'>
      <ToastContainer/>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/doctors' element={<DoctorsPage />} />
        <Route path='/doctors/:speciality' element={<DoctorsPage />} />
        <Route path='/my-appointments' element={<MyAppointments />} />
        <Route path='/myprofile' element={<MyProfile />} />
        <Route path='/login' element={<UserLogin />} />
        <Route path='/book_appointment/:docId' element={<Appointments />} />
      </Routes>
<Footer/>

    </div>
  )
}

export default App