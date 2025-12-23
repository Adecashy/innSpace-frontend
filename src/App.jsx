import React from 'react'
import PublicPages from './components/layouts/PublicPages'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AdminLayout from './pages/adminPage/AdminLayout'
import AdminProtectedRoute from './pages/adminPage/components/AdminProtectedRoute'
import { Toaster } from 'sonner'
import HotelProvider from './contexts/hotelContext'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <HotelProvider>
          <div>
            <Toaster richColors position="top-right" closeButton visibleToasts={1} />
            <Routes>
              <Route path='/*' element={<PublicPages />} />
              <Route path='/login' element={<LoginPage />} />
              <Route path='/signup' element={<SignupPage />} />
              <Route element={<AdminProtectedRoute />}>
                <Route path='/admin/*' element={<AdminLayout />}/>
              </Route>
            </Routes>
          </div>
        </HotelProvider>
      </BrowserRouter>
    </div>
  )
}

export default App