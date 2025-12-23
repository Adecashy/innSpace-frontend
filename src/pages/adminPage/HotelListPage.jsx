import { yupResolver } from '@hookform/resolvers/yup'
import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import * as yup from "yup"

const schema = yup.object().shape({
    name: yup.string().required("Name is required"),
    description: yup.string().required("description is required"),
    rating: yup.number()
    .typeError("Rating must be a number")   // <-- important
    .required("Rating is required")
    .min(0, "Rating must be at least 0")
    .max(5, "Rating cannot exceed 5"),
    amenities: yup.string().required("amenities is required")
    .test("is-array", "Enter atleast one amenity", (value) => {
        return value && value.split(",").filter(a => a.trim() !== "").length > 0
    }),
    address: yup.string().required("address is required"),
    city: yup.string().required("city is required"),
    country: yup.string().required("country is required"),
    // images: yup.mixed()
    // .test("required", "atleast 3 images are required", (value) => value && value.length >= 3)
    // .test("fileType", "only image files are allowed", (value)=> {
    //     if (!value || value.length === 0) return false
    //     return [...value].every((file) => file.type.startsWith("image/"))
    // })
})

const HotelListPage = () => {
    const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm({
        resolver: yupResolver(schema)
    })

    const [previewImages, setPreviewImages] = useState([]);
    const [images, setImages] = useState([]);
    const [submitting, setSubmitting] = useState(false)

    const handleImages = (e) => {
        const files = Array.from(e.target.files);
        //combine old + new files
        const updatedFiles = [...images, ...files];

        if (updatedFiles.length > 10) {
            toast.error("You can only upload a maximum of 10 images")
        }
        setImages(updatedFiles)
        setValue("images", updatedFiles);

        // generate preview URLs
        const previews = updatedFiles.map(file => URL.createObjectURL(file));

        setPreviewImages(previews);
    }

    const onSubmit = async (data) => {
        if (images.length < 3) {
            toast.error("Please upload at least 3 images");
            return;
        }
        setSubmitting(true)
        const amenitiesArray = data.amenities.split(",").map(a => a.trim()).filter(a => a !== "")
        try {
            const formData = new FormData()
            formData.append("name", data.name)
            formData.append("description", data.description)
            formData.append("amenities", JSON.stringify(amenitiesArray))
            formData.append("address", data.address)
            formData.append("city", data.city)
            formData.append("country", data.country)
            formData.append("rating", Number(data.rating))
            images.forEach(file => {
                formData.append("images", file);
            });
            const res = await fetch("http://localhost:6006/api/hotels/add-hotel", {
                method: "POST",
                body: formData
            })
            const result = await res.json()
            if (!result.success) {
                throw new Error(result.message || "failed to add hotel")
            }
            if (result.success) {
                toast.success("Hotel added successfully!")
                reset()
                setImages([])
                setPreviewImages([])
            }
            console.log("hotel added:", result)
        } catch (error) {
            console.log(error);
            toast.error(error.message || "failed to add hotel")
        } finally{
            setSubmitting(false)
        }
    }

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-6'>
                <h1>Add Hotels</h1>
                <input className='border border-[#4c5666] bg-white p-2 rounded-xl max-w-1/2' type="text" placeholder='name' id='name' {...register("name")} />
                {errors.name && <p className='text-sm text-red-600'>{errors.name.message}</p>}
                <input className='border border-[#4c5666] bg-white p-2 rounded-xl max-w-1/2' type="text" placeholder='description' id='description' {...register("description")} />
                {errors.description && <p className='text-sm text-red-600'>{errors.description.message}</p>}

                <input className='border border-[#4c5666] bg-white p-2 rounded-xl max-w-1/2' type="text" placeholder='amenities' id='amenities' {...register("amenities")} />
                {errors.amenities && <p className='text-sm text-red-600'>{errors.amenities.message}</p>}
                <div className='flex flex-col gap-6'>
                    <label htmlFor="">Location</label>

                    <input className='border border-[#4c5666] bg-white p-2 rounded-xl max-w-1/2' type="text" placeholder='address' id='address' {...register("address")} />
                    {errors.address && <p className='text-sm text-red-600'>{errors.address.message}</p>}

                    <input className='border border-[#4c5666] bg-white p-2 rounded-xl max-w-1/2' type="text" placeholder='city' id='city' {...register("city")} />
                    {errors.city && <p className='text-sm text-red-600'>{errors.city.message}</p>}
        
                    <input className='border border-[#4c5666] bg-white p-2 rounded-xl max-w-1/2' type="text" placeholder='country' id='country' {...register("country")} />
                    {errors.country && <p className='text-sm text-red-600'>{errors.country.message}</p>}
                </div>

                <input className='border border-[#4c5666] bg-white p-2 rounded-xl max-w-1/2' type="number" step="0.1" min="0" max="5" placeholder='rating' id='rating' {...register("rating")} />
                {errors.rating && <p className='text-sm text-red-600'>{errors.rating.message}</p>}

                <input className='border border-[#4c5666] bg-white p-2 rounded-xl max-w-1/2' type="file" placeholder='images' name='images' accept="image/png, image/jpeg, image/jpg" multiple onChange={handleImages} />
                {previewImages.length > 0 && (
                <div className="flex gap-4 mt-4 flex-wrap">
                    {previewImages.map((src, index) => (
                    <div key={index} className="relative">
                        <img
                        src={src}
                        alt="Preview"
                        className="w-14 h-14 object-cover rounded-lg shadow"
                        />
                    </div>
                    ))}
                </div>
                )}

                {errors.images && <p className='text-sm text-red-600'>{errors.images.message}</p>}

                <button className='bg-[#f6be3a] p-3 rounded-xl max-w-1/2 cursor-pointer disabled:bg-[#999999] disabled:cursor-not-allowed' disabled={submitting}>Add Hotel</button>
            </form>
        </div>
    )
}

export default HotelListPage