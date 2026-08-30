import React, { useContext, useEffect, useState } from 'react'
import DashboardNav from './components/DashboardNav'
import { Route, Routes } from 'react-router-dom'
import DashboardLandingPage from './DashboardLandingPage'
import Footer from '../../components/layouts/Footer'
import { NavLink, Outlet } from "react-router-dom";
import { userContext } from '../../contexts/userContext'
import LogoutPage from '../LogoutPage'

const NavItem = ({ to, label,onClick }) => {
  return (
    <NavLink
      to={to}
      end
      onClick={onClick}
      className={({ isActive }) =>
        `px-4 py-3 rounded-xl transition font-medium ${
          isActive
            ? "bg-[#f6be3a] text-[#1b4965]"
            : "hover:bg-[#143a52]"
        }`
      }
    >
      {label}
    </NavLink>
  );
};

const DashboardLayout = () => {
    const { profile, getUserProfile } = useContext(userContext)
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const displayName = profile?.name?.split(" ")[1] || "..."
    
    useEffect(() => {
      getUserProfile()
    }, [])

    const closeMenu = () => {
      setIsMenuOpen(false)
    }
  return (
    <div>
        <div className="flex min-h-screen bg-[#f8f9fa]">

        {/* Sidebar */}
        <aside className=" hidden md:flex w-64 bg-[#1b4965] text-white flex-col justify-between shrink-0">

            <div>
            {/* Logo */}
            <div className="p-6 text-2xl font-bold tracking-wide">
                InnSpace
            </div>

            {/* Nav */}
            <nav className="mt-8 flex flex-col gap-2 px-4">
                <NavItem to="/dashboard" label="Explore Hotels" />
                <NavItem to="/dashboard/bookings" label="My Bookings" />
                <NavItem to="/dashboard/profile" label="Profile" />
                <NavItem to="/dashboard/payments" label="Payments" />
            </nav>
            </div>

            {/* Footer */}
            <div className="p-4 text-sm text-gray-300">
            © {new Date().getFullYear()} InnSpace
            </div>
        </aside>

        {/* Main Section */}
        <div className="flex-1 min-w-0 flex flex-col">

          {/* Mobile Header */}
          <header className="md:hidden bg-white px-6 py-4 flex items-center justify-between">
              <div className='text-xl font-bold'>
                Innspace
              </div>
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className='text-2xl' aria-label='Toggle dashboard menu'>
                {isMenuOpen ? "✕" : "☰"}
              </button>
          </header>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div>
              <nav className="flex flex-col gap-2">
                  <NavItem to="/dashboard" label="Explore Hotels" onClick={closeMenu} />
                  <NavItem to="/dashboard/bookings" label="My Bookings" onClick={closeMenu} />
                  <NavItem to="/dashboard/profile" label="Profile" onClick={closeMenu} />
                  <NavItem to="/dashboard/payments" label="Payments" onClick={closeMenu} />
              </nav>
              {/* Mobile Logout */}
              <div className='mt-4 pt-4 border-t border-[#2f607a]'>
                <LogoutPage />
              </div>
            </div>
          )}

            {/* Topbar */}
            <header className="bg-white shadow-sm sm:px-6 py-4 flex items-center justify-between">
            <h1 className="text-lg sm:text-xl font-semibold text-[#1b4965] truncate">
                Welcome {displayName}
            </h1>

            <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                <button className="relative text-lg">
                🔔
                <span className="absolute -top-1 -right-1 bg-red-500 text-xs text-white rounded-full px-1">
                    3
                </span>
                </button>

                <div className="flex items-center gap-2">
                <img
                    src={ 
                      profile?.name 
                      ? `https://api.dicebear.com/7.x/initials/svg?seed=${profile.name}&backgroundColor=1b4965`
                      : "https://api.dicebear.com/7.x/initials/svg?seed=guest"
                    }
                    alt="user"
                    className="w-9 h-9 rounded-full object-cover"
                />
                <div className='hidden md:block'>
                  <LogoutPage />
                </div>
                </div>
            </div>
            </header>

            {/* Page Content */}
            <main className="flex-1 p-4 sm:p-6">
            <Outlet />
            <div>
                <Routes>
                    <Route path='/' element={<DashboardLandingPage />} />
                </Routes>
            </div>
            </main>

        </div>
        </div>
        <Footer />
    </div>

  )
}

export default DashboardLayout