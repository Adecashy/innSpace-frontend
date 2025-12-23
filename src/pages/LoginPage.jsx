import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const LoginPage = () => {
    const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
            <h1 className="text-2xl font-semibold text-center text-[#1b4965]">Welcome Back</h1>
            <p className="text-center text-gray-500 text-sm mt-1">Login to continue</p>
            <form className="mt-6 space-y-4">
                <input
                type="email"
                placeholder="Email Address"
                className="w-full rounded-xl border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#1b4965]"
                />


                <div className="relative">
                <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full rounded-xl border px-4 py-2 pr-12 focus:outline-none focus:ring-2 focus:ring-[#1b4965]"
                />
                <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500"
                >
                {showPassword ? "Hide" : "Show"}
                </button>
                </div>


                <button
                type="submit"
                className="w-full bg-[#1b4965] hover:bg-[#163d56] text-white py-2 rounded-xl"
                >
                Login
                </button>
            </form>


            <p className="mt-6 text-center text-sm">
            Don’t have an account?
            <Link to="/signup" className="ml-1 text-[#1b4965] font-medium hover:underline">
            Sign up
            </Link>
            </p>
        </div>
    </div>
  )
}

export default LoginPage