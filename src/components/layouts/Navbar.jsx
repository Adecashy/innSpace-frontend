import React from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'


const NavItem = ({ to, label }) => {
  return (
    <NavLink
      to={to}
      end
      className={({ isActive }) =>
        `px-5 py-2 rounded-3xl transition ${
          isActive
            ? "bg-[#1b4965] text-[#ffffff]"
            : "hover:bg-[#f6be3a]"
        }`
      }
    >
      {label}
    </NavLink>
  );
};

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
        <nav className='flex gap-16 items-center '>
            <NavItem to="/" label="Home" />
            <NavItem to="/explore" label="Explore Hotels" />
            <NavItem to="/favorite" label="Favorites" />
            <NavItem to="/support" label="Support" />
        </nav>
        <div className='flex gap-8 items-center'>
            <button className='bg-[#f6be3a] border-0 rounded-2xl px-5 py-2 cursor-pointer' onClick={gotoLogin}>Login</button>
            <button className='border-[#1b4965] border text-[#1b4965] rounded-2xl px-5 py-2 hover:bg-[#1b4965] cursor-pointer hover:text-[#ffffff]' onClick={gotoSignUp}>Sign up</button>
        </div>
    </div>
  )
}

export default Navbar