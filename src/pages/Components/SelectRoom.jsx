import React, { useContext, useEffect } from 'react'
import { hotelContext } from '../../contexts/hotelContext'
import { useParams } from 'react-router-dom'

const SelectRoom = ({ bookingData, setBookingData }) => {
    const { hotel, fetchSingleHotel } = useContext(hotelContext)
    const { id } = useParams()

    useEffect(() => {
        fetchSingleHotel(id)
    },[id])

  return (
    <div>
        <div className='bg-[#ffffff] flex max-w-200 shadow-md flex-col p-8 pb-10 rounded-2xl gap-4'>
            <h1 className='text-xl'>Select Dates</h1>
            <div className='flex items-center justify-between w-full'>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="">Check-in</label>
                    <input className='border border-[#b8c8d1] p-2 rounded-xl' type="date" />
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="">Check-out</label>
                    <input className='border border-[#b8c8d1] p-2 rounded-xl' type="date" />
                </div>
                <select className='border border-[#b8c8d1] py-3 mt-5 rounded-xl' name="" id="">
                    <option value="">Guests</option>
                    <option value="adults">Adults</option>
                    <option value="children">Children</option>
                    <button>Done</button>
                </select>
            </div>
        </div>
        <div className='mt-6'>
            <h2>Choose Your Rooms</h2>
             <p className='mt-2'>{hotel?.rooms.map((r, i) => (
                <div className='bg-[#ffffff] w-200 shadow-md mb-4 p-4 flex flex-col gap-8 rounded-2xl shadow-sm hover:border hover:cursor-pointer'>
                    <div className='flex justify-between'>
                        <div>
                            <h2>{r.type}</h2>
                            {/* <p>• up to {r.maxGuests} guests</p> */}
                            <img src={r.image} alt="" width="150px" className='mt-2' />
                            <p className='flex flex-row gap-1 mt-4'> {r.amenities.map((arr, i) => (
                                <div>
                                    <span className='bg-[#E9ECEF] px-3 py-2 rounded-3xl text-sm'>
                                        {arr}
                                    </span>
                                </div>))}
                            </p>
                        </div>
                        <div>
                            <p className='text-[#1b4965] font-bold text-3xl'>#{r.pricePerNight}</p>
                            <span className='text-sm'>per night</span>
                        </div>
                    </div>
                    <button className='px-3 text-sm text-center py-1.5 rounded-2xl bg-[#f6be3a]'>Add Room</button>
                </div>
            ))}</p>
        </div>
    </div>
  )
}

export default SelectRoom