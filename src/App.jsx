import React from 'react'
import PublicPages from './components/layouts/PublicPages'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AdminLayout from './pages/adminPage/AdminLayout'
import AdminProtectedRoute from './pages/adminPage/components/AdminProtectedRoute'
import { Toaster } from 'sonner'
import HotelProvider from './contexts/hotelContext'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import BookingProvider from './contexts/BookingContext'
import UserProvider from './contexts/userContext'
import DashboardLayout from './pages/dashboard/DashboardLayout'
import SingleHotelPage from './pages/SingleHotelPage'
import BookingPage from './pages/BookingPage'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <UserProvider>
          <HotelProvider>
            <BookingProvider>
              <div>
                <Toaster richColors position="top-right" closeButton visibleToasts={1} />
                <Routes>
                  <Route path='/*' element={<PublicPages />} />
                  <Route path='/login' element={<LoginPage />} />
                  <Route path='/signup' element={<SignupPage />} />
                  <Route path='/hotels/:id' element={<SingleHotelPage />} />
                  <Route path='/hotels/:id/book' element={<BookingPage />} />
                  <Route path='/dashboard/*' element={<DashboardLayout />} />
                  <Route element={<AdminProtectedRoute />}>
                    <Route path='/admin/*' element={<AdminLayout />}/>
                  </Route>
                </Routes>
              </div>
            </BookingProvider>
          </HotelProvider>
        </UserProvider>
      </BrowserRouter>
    </div>
  )
}

export default App