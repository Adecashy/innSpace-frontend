import { yupResolver } from '@hookform/resolvers/yup';
import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import * as yup from "yup"

const signupSchema = yup.object({
    email: yup.string().required("email is required").email("kindly enter a valid email"),
    name: yup.string().required("name is required"),
    phone: yup.number(),
    password: yup.string().required("password is required").min(6, "password must be at least 6 characters")
})

const SignupPage = () => {
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate()
    const [submitting, setSubmitting ] = useState(false)
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(signupSchema),
        defaultValues: {
            email: "",
            name: "",
            phone: "",
            password: ""
        }
    })
    const API_URL = `https://innspace-backend.onrender.com/api`

    const onSubmit = async (inputValue) => {
        setSubmitting(true)
        try {
            const res = await fetch(`${API_URL}/auth/signup`, {
                method: "POST",
                body: JSON.stringify(inputValue),
                headers: {
                    "Content-Type": "application/json"
                }
            })
            const result = await res.json()
            if (result.success) {
                toast.success(result.message || "Registration successful")
                navigate("/login")
            } else {
                toast.error(result.message || "something went wrong")
            }
        } catch (error) {
            console.log(error)
        } finally {
            setSubmitting(false)
        }
    }
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
            <h1 className="text-2xl font-semibold text-center text-[#1b4965]">Create Account</h1>
            <p className="text-center text-gray-500 text-sm mt-1">Sign up to get started</p>


            <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
              <input
              type="text"
              placeholder="Full Name"
              id='name'
              {...register("name")}
              className="w-full rounded-xl border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#1b4965]"
              />
              {errors.name && <h5 className="text-sm text-red-500">{errors.name.message}</h5>}


              <input
              type="email"
              placeholder="Email Address"
              id='email'
              {...register("email")}
              className="w-full rounded-xl border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#1b4965]"
              />
              {errors.email && <h5 className="text-sm text-red-500">{errors.email.message}</h5>}


              <div className="relative">
              <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              id="password"
              {...register("password")}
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
              {errors.password && <h5 className="text-sm text-red-500">{errors.password.message}</h5>}


              <input
              type="number"
              placeholder="Phone Number"
              id='phone'
              {...register("phone")}
              className="w-full rounded-xl border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#1b4965]"
              />


              <button
              disabled={submitting}
              className="w-full bg-[#1b4965] hover:bg-[#163d56] text-white py-2 rounded-xl disabled:bg-[#999999] disabled:cursor-not-allowed"
              >
              Sign Up
              </button>
            </form>


            <p className="mt-6 text-center text-sm">
            Already have an account?
            <Link to="/login" className="ml-1 text-[#1b4965] font-medium hover:underline">
            Login
            </Link>
            </p>
        </div>
    </div>
  )
}

export default SignupPage