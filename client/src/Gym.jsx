import React from 'react'
import Navbar from './Components/Navbar'
import { Routes , Route } from 'react-router-dom'
import Members from './Pages/Members'
import Trainers from './Pages/Trainers'
import Home from './Pages/Home'
import Tools from './Pages/Tools'
import Store from './Pages/Store'
import Diet from './Pages/Diet'
const Gym = () => {
  return (
    <>

        <Navbar />

        <Routes >
            <Route path="/" element={<Home />} />
            <Route path="/members" element={<Members />} />
            <Route path="/trainers" element={<Trainers />} />
            <Route path="/tools" element={<Tools />} />
            <Route path="/store" element={<Store />} />
            <Route path="/diet" element={<Diet />} />

        </Routes>
    </>
  )
}

export default Gym