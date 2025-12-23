import React, { useContext, useEffect, useState } from 'react'
import { hotelContext } from '../../contexts/hotelContext'
import * as yup from "yup"
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { toast } from 'sonner'

const schema = yup.object().shape({
    type: yup.string().required("Room Type is required"),
    pricePerNight: yup.string().required("pricePerNight is required"),
    maxGuests: yup.number().required("maxGuests is required"),
    amenities: yup.string().required("amenities is required")
    .test("is-array", "Enter atleast one amenity", (value) => {
        return value && value.split(",").filter(a => a.trim() !== "").length > 0
    }),
    image: yup.mixed().required("image is required").test("fileType", "only image files are allowed", (value) =>{
        return value && value.length > 0 && value[0] && value[0].type.startsWith("image/")
    })
})

const RoomListPage = () => {
    const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm({
        resolver: yupResolver(schema)
    })
    const { hotels, fetchHotels } = useContext(hotelContext)
    const [submitting, setSubmitting] = useState(false)

    useEffect(() => {
        fetchHotels()
    }, [])

    const onSubmit = async (data) => {
        setSubmitting(true)
        const amenitiesArray = data.amenities.split(",").map(a => a.trim()).filter(a => a !== "")
        try {
            const formData = new FormData()
            formData.append("hotelId", data.hotelId)
            formData.append("type", data.type)
            formData.append("pricePerNight", data.pricePerNight)
            formData.append("amenities", JSON.stringify(amenitiesArray))
            formData.append("maxGuests", data.maxGuests)
            formData.append("image", data.image[0])
            const res = await fetch("http://localhost:6006/api/hotel/rooms/add-room", {
                method: "POST",
                body: formData
            })
            const result = await res.json()
            if (!result.success) {
                throw new Error(result.message || "failed to add room")
            }
            if (result.success) {
                toast.success("Hotel room added successfully!")
                reset()
            }
            console.log("hotel room added:", result)
        } catch (error) {
            console.log(error);
            toast.error(error.message || "failed to add room")
        } finally{
            setSubmitting(false)
        }
    }

  return (
    <div>
        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-6'>
            <h1>Add Hotel Rooms</h1>
            <select className='border border-[#4c5666] bg-white p-2 rounded-xl max-w-1/2' type="text" {...register("hotelId")}>
                <option value="">Select Hotel</option>
                {hotels.map(ele => (
                    <option key={ele._id} value={ele._id}>{ele.name}</option>
                ))}
            </select>
            {errors.type && <p className='text-sm text-red-600'>{errors.type.message}</p>}
            <select className='border border-[#4c5666] bg-white p-2 rounded-xl max-w-1/2' type="text" placeholder='type' id='type' {...register("type")}>
                <option value="">Room Type</option>
                <option>Deluxe Room</option>
                <option>Executive Suite</option>
                <option>Presidential Suite</option>
                <option>Family Room</option>
            </select>
            {errors.type && <p className='text-sm text-red-600'>{errors.type.message}</p>}

            <input className='border border-[#4c5666] bg-white p-2 rounded-xl max-w-1/2' type="text" placeholder='pricePerNight' id='pricePerNight' {...register("pricePerNight")} />
            {errors.pricePerNight && <p className='text-sm text-red-600'>{errors.pricePerNight.message}</p>}

            <input className='border border-[#4c5666] bg-white p-2 rounded-xl max-w-1/2' type="number" placeholder='maxGuests' id='maxGuests' {...register("maxGuests")} />
            {errors.maxGuests && <p className='text-sm text-red-600'>{errors.maxGuests.message}</p>}
            

            <input className='border border-[#4c5666] bg-white p-2 rounded-xl max-w-1/2' type="text" placeholder='amenities' id='amenities' {...register("amenities")} />
            {errors.amenities && <p className='text-sm text-red-600'>{errors.amenities.message}</p>}

            <input className='border border-[#4c5666] bg-white p-2 rounded-xl max-w-1/2' type="file" placeholder='image' name='image' accept="image/png, image/jpeg, image/jpg" {...register("image")} />
            {errors.image && <p className='text-sm text-red-600'>{errors.image.message}</p>}

            <button className='bg-[#f6be3a] p-3 rounded-xl max-w-1/2 cursor-pointer disabled:bg-[#999999] disabled:cursor-not-allowed' disabled={submitting}>Add Hotel Room</button>
        </form>
    </div>
  )
}

export default RoomListPage