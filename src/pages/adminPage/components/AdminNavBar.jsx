import React from 'react'
import { Link } from 'react-router-dom'

const AdminNavBar = () => {
  return (
     <>
        <div className='flex justify-between items-center p-4 border-b border-b-[#1b4965]'>
            <Link to="/" >InnSpace</Link>
            {/* <div className='flex gap-16 items-center '>
                <Link className='bg-[#1b4965] text-[#fff] px-5 py-2 rounded-3xl' to="/">Home</Link>
                <Link className='hover:bg-[#f6be3a] px-5 py-2 rounded-3xl' to="/explore">Explore Hotels</Link>
                <Link className='hover:bg-[#f6be3a] px-5 py-2 rounded-3xl' to="/favorite">Favorites</Link>
                <Link className='hover:bg-[#f6be3a] px-5 py-2 rounded-3xl' to="/support">Support</Link>
            </div> */}
            <div className='flex gap-8 items-center'>
                {/* <button className='bg-[#f6be3a] border-0 rounded-2xl px-5 py-2 cursor-pointer'>Login</button>
                <button className='border-[#1b4965] border text-[#1b4965] rounded-2xl px-5 py-2 hover:bg-[#1b4965] cursor-pointer hover:text-[#fff]'>Sign up</button> */}
                <div className=''>
                    <h5>John Wick</h5>
                    <p>Admin</p>
                </div>
                <span className='w-13 h-13 bg-[#1b4965] text-xl text-[#ffffff] rounded-full items-center content-center text-center'>AD</span>
            </div>
        </div>
     </>
  )
}

export default AdminNavBar