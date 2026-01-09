import React from 'react'
import Navbar from './Navbar'
import { Route, Routes } from 'react-router-dom'
import LandingPage from '../../pages/LandingPage'
import Footer from './Footer'
import SingleHotelPage from '../../pages/SingleHotelPage'
import BookingPage from '../../pages/BookingPage'

const PublicPages = () => {
  return (
    <div>
        <Navbar />
        <Routes>
            <Route path='/' element={<LandingPage />} />
        </Routes>
        <Footer />
    </div>
  )
}

export default PublicPages