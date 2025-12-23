import React from 'react'
import AdminNavBar from './components/AdminNavBar'
import { Link, Route, Routes } from 'react-router-dom'
import HotelListPage from './HotelListPage'
import RoomListPage from './RoomListPage'
import Footer from '../../components/layouts/Footer'

const AdminLayout = () => {
  return (
    <div>
        <AdminNavBar />
        <div className='flex'>
            <aside className='flex flex-col fixed gap-4 p-8 h-full w-1/5 border-r border-[#1b4965]'>
                <p className='text-xl text-[#4c5666] hover:bg-[#f6be3a] px-6 py-3 rounded-2xl '><Link to="/admin/dashboard">Dashboard</Link></p>
                <p className='text-xl text-[#4c5666] hover:bg-[#f6be3a] px-6 py-3 rounded-2xl '><Link to="/admin/hotels">Hotels</Link></p>
                <p className='text-xl text-[#4c5666] hover:bg-[#f6be3a] px-6 py-3 rounded-2xl '><Link to="/admin/hotel/rooms">Hotel Rooms</Link></p>
                <p className='text-xl text-[#4c5666] hover:bg-[#f6be3a] px-6 py-3 rounded-2xl '><Link to="/admin/bookings">Bookings</Link></p>
                <p className='text-xl text-[#4c5666] hover:bg-[#f6be3a] px-6 py-3 rounded-2xl '><Link to="/admin/settings">Settings</Link></p>
            </aside>
            <div className='w-4/5 ml-auto p-16 bg-[#f8f9f9]'>
                <Routes>
                    <Route path='/hotels' element={<HotelListPage />} />
                    <Route path='/hotel/rooms' element={<RoomListPage />} />
                </Routes>
            </div>
        </div>  
        <Footer />
    </div>
  )
}

export default AdminLayout