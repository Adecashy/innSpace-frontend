import React, { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'


const NavItem = ({ to, label, onClick }) => {
  return (
    <NavLink
      to={to}
      end
      onClick={onClick}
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
  const [isMenuOpen, setIsMenuOpen ] = useState(false)
  const gotoSignUp = () => {
    setIsMenuOpen(false)
    navigate("/signup")
  }
  const gotoLogin = () => {
    setIsMenuOpen(false)
    navigate("/login")
  }
  const closeMenu = () => {
    setIsMenuOpen(false)
  }
  return (
    <header className='relative flex justify-between items-center p-4 shadow-md '>
        <Link to="/" className="text-xl font-bold" >InnSpace</Link>
        <nav className='hidden md:flex gap-6 items-center '>
            <NavItem to="/" label="Home" />
            <NavItem to="/explore" label="Explore Hotels" />
            <NavItem to="/favorite" label="Favorites" />
            <NavItem to="/support" label="Support" />
        </nav>
        <div className='hidden md:flex gap-4 items-center'>
            <button className='bg-[#f6be3a] border-0 rounded-2xl px-5 py-2 cursor-pointer' onClick={gotoLogin}>Login</button>
            <button className='border-[#1b4965] border text-[#1b4965] rounded-2xl px-5 py-2 hover:bg-[#1b4965] cursor-pointer hover:text-[#ffffff]' onClick={gotoSignUp}>Sign up</button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-2xl" onClick={() => setIsMenuOpen(!isMenuOpen)}aria-label="Toggle menu">{isMenuOpen ? "✕" : "☰"}
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-md p-5 z-50 md:hidden">
          
          <nav className="flex flex-col gap-3">
            <NavItem to="/" label="Home" onClick={closeMenu} />
            <NavItem to="/explore" label="Explore Hotels" onClick={closeMenu} />
            <NavItem to="/favorite" label="Favorites" onClick={closeMenu} />
            <NavItem to="/support" label="Support" onClick={closeMenu} />
          </nav>

          <div className="flex flex-col gap-3 mt-5">
            <button className="bg-[#f6be3a] rounded-2xl px-5 py-2" onClick={gotoLogin}>Login
            </button>
            <button className="border border-[#1b4965] text-[#1b4965] rounded-2xl px-5 py-2 hover:bg-[#1b4965] hover:text-white" onClick={gotoSignUp}
            >Sign up
            </button>
          </div>

        </div>
      )}
    </header>
  )
}

export default Navbar