import React from 'react'
import LogoutPage from '../../LogoutPage'
import { Link } from 'react-router-dom'

const DashboardNav = () => {
  return (
    <div className='flex justify-between items-center p-4 shadow-md '>
        <Link to="/" >InnSpace</Link>
        <div className='flex gap-16 items-center '>
            <Link className='bg-[#1b4965] text-[#ffffff] px-5 py-2 rounded-3xl' to="/">Home</Link>
            <Link className='hover:bg-[#f6be3a] px-5 py-2 rounded-3xl' to="/explore">Hotels</Link>
            <Link className='hover:bg-[#f6be3a] px-5 py-2 rounded-3xl' to="/bookings">Bookings</Link>
            <Link className='hover:bg-[#f6be3a] px-5 py-2 rounded-3xl' to="/support">Support</Link>
        </div>
        <LogoutPage />
    </div>
  )
}

export default DashboardNav