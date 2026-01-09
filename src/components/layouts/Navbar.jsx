import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()
  const gotoSignUp = () => {
    navigate("/signup")
  }
  const gotoLogin = () => {
    navigate("/login")
  }
  return (
    <div className='flex justify-between items-center p-4 shadow-md '>
        <Link to="/" >InnSpace</Link>
        <div className='flex gap-16 items-center '>
            <Link className='bg-[#1b4965] text-[#ffffff] px-5 py-2 rounded-3xl' to="/">Home</Link>
            <Link className='hover:bg-[#f6be3a] px-5 py-2 rounded-3xl' to="/explore">Explore Hotels</Link>
            <Link className='hover:bg-[#f6be3a] px-5 py-2 rounded-3xl' to="/favorite">Favorites</Link>
            <Link className='hover:bg-[#f6be3a] px-5 py-2 rounded-3xl' to="/support">Support</Link>
        </div>
        <div className='flex gap-8 items-center'>
            <button className='bg-[#f6be3a] border-0 rounded-2xl px-5 py-2 cursor-pointer' onClick={gotoLogin}>Login</button>
            <button className='border-[#1b4965] border text-[#1b4965] rounded-2xl px-5 py-2 hover:bg-[#1b4965] cursor-pointer hover:text-[#ffffff]' onClick={gotoSignUp}>Sign up</button>
        </div>
    </div>
  )
}

export default Navbar