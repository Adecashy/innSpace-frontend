import { yupResolver } from '@hookform/resolvers/yup'
import React, { useContext, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import * as yup from "yup"
import { userContext } from '../../contexts/userContext'

const GuestDetails = ({ onSubmit }) => {
    const guestSchema = yup.object({
        name: yup.string().required("Full name is required"),
        email: yup.string().required("Email is required"),
        phone: yup.string().required("Phone number is required"),
        requests: yup.string()
    })

    const { profile, getUserProfile } = useContext(userContext)

    const { register, reset, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(guestSchema),
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            requests: ""
        }
    })

    useEffect(()=> {
       getUserProfile()
    },[])

    useEffect(() => {
        if (profile) {
            reset({
                name: profile.name || "",
                email: profile.email || "",
                phone: profile.phone || "",
                requests: ""
            })
        }
    }, [profile, reset])

    // useEffect(() => {
    //     setSubmitHandler(() => handleSubmit(onSubmit))
    // }, [handleSubmit, onSubmit, setSubmitHandler])

  return (
    <form id='guest-form' onSubmit={handleSubmit(onSubmit)}>
        <div className='bg-[#ffffff] flex shadow-md w-200 flex-col p-8 pb-10 rounded-2xl gap-4'>
            <h1 className='text-xl'>Guest Information</h1>
            <div className='flex flex-col w-full'>
                <div className='flex flex-col mb-4 gap-1'>
                    <label htmlFor="">Full Name</label>
                    <input className='border border-[#b8c8d1] p-2 rounded-xl' id="name" {...register("name")} type="text" placeholder='John Doe' />
                    {errors.name && <h5 className="text-sm text-red-500">{errors.name.message}</h5>}
                </div>
                <div className='flex flex-col mb-4 gap-1'>
                    <label htmlFor="">Email Address</label>
                    <input className='border border-[#b8c8d1] p-2 rounded-xl' id='email' {...register("email")} type="text" placeholder='johndoe@dev.com' />
                    {errors.email && <h5 className="text-sm text-red-500">{errors.email.message}</h5>}
                </div>
                <div className='flex flex-col mb-4 gap-1'>
                    <label htmlFor="">Phone Number</label>
                    <input className='border border-[#b8c8d1] p-2 rounded-xl' id='phone' {...register("phone")} type="text" placeholder='+234 8012301221' />
                    {errors.phone && <h5 className="text-sm text-red-500">{errors.phone.message}</h5>}
                </div>
                <div className='flex flex-col mb-4 gap-1'>
                    <label htmlFor="">Special Requests (Optional)</label>
                    <textarea rows={5}
                     placeholder='Any Special requirements or accessibility needs?'
                     className='border border-[#b8c8d1] p-2 rounded-xl'
                     type="text" id='requests' {...register("requests")} />
                </div>
            </div>
        </div>
    </form>
  )
}

export default GuestDetails