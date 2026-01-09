import React, { useContext, useEffect } from 'react'
import DashboardNav from './components/DashboardNav'
import { Route, Routes } from 'react-router-dom'
import DashboardLandingPage from './DashboardLandingPage'
import Footer from '../../components/layouts/Footer'
import { NavLink, Outlet } from "react-router-dom";
import { userContext } from '../../contexts/userContext'
import LogoutPage from '../LogoutPage'

const NavItem = ({ to, label }) => {
  return (
    <NavLink
      to={to}
      end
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
    const displayName = profile?.name?.split(" ")[1] || "..."
    
    useEffect(() => {
      getUserProfile()
    }, [])
  return (
    <div>
        <div className="flex min-h-screen bg-[#f8f9fa]">

        {/* Sidebar */}
        <aside className="w-64 bg-[#1b4965] text-white hidden md:flex flex-col justify-between">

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
        <div className="flex-1 flex flex-col">

            {/* Topbar */}
            <header className="bg-white shadow-sm px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-semibold text-[#1b4965]">
                Welcome {displayName}
            </h1>

            <div className="flex items-center gap-4">
                <button className="relative">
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
                
                <LogoutPage />
                </div>
            </div>
            </header>

            {/* Page Content */}
            <main className="flex-1 p-6">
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