import React, { useContext, useEffect, useState } from 'react'
import { hotelContext } from '../../contexts/hotelContext'
import { useParams } from 'react-router-dom'
import GuestSelector from './GuestsSelector'
import { useForm } from 'react-hook-form'
import { bookingContext } from '../../contexts/BookingContext'

const SelectRoom = ({ bookingData, setBookingData }) => {
    const { nights, register, selectedRooms, addRoom, removeRoom } = useContext(bookingContext)
    const [guests, setGuests] = useState({
        adults: 1,
        children: 0
    })
    const { hotel, fetchSingleHotel } = useContext(hotelContext)
    const { id } = useParams()

    useEffect(() => {
        fetchSingleHotel(id)
    },[id])
    
    
  return (
    <div className='w-full min-w-0'>
        <div className='relative flex w-full min-w-0 flex-col gap-5 rounded-2xl bg-[#ffffff] p-4 shadow-md sm:p-6 max-w-[800px]'>
            <h1 className='text-xl font-medium'>Select Dates</h1>
            <div className='grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                <div className='flex min-w-0 flex-col gap-1.5'>
                    <label htmlFor="" className='text-sm font-medium text-[#2c2c2c]'>Check-in</label>
                    <input className='h-11 w-full min-w-0 rounded-xl border border-[#b8c8d1] px-3 text-sm outline-none focus:border-[#1b4965]' type="date" {...register("checkInDate")} />
                </div>
                <div className='flex min-w-0 flex-col gap-1.5'>
                    <label htmlFor="" className='text-sm font-medium text-[#2c2c2c]'>Check-out</label>
                    <input className='h-11 w-full min-w-0 rounded-xl border border-[#b8c8d1] px-3 text-sm outline-none focus:border-[#1b4965]' type="date" {...register("checkOutDate")} />
                </div>
                <div className='flex min-w-0 flex-col gap-1.5 sm:col-span-2 lg:col-span-1'>
                    <label className='text-sm font-medium text-[#2c2c2c]'>Guests</label>
                    <GuestSelector guests={guests} setGuests={setGuests} />
                </div>
            </div>
            <h2 className='text-sm text-[#767676]'>{nights} nights</h2>
        </div>
        <div className='mt-6 w-full min-w-0'>
            <h2 className='text-xl font-medium'>Choose Your Rooms</h2>
             <div className='mt-4 flex w-full min-w-0 flex-col gap-4'>{hotel?.rooms.map((r, i) => {
                const isSelected = selectedRooms.includes(r._id)

                return (
                  <div key={i} className='w-full min-w-0 rounded-2xl bg-[#ffffff] p-4 shadow-md transition hover:border-[#1b4965] hover:cursor-pointer sm:p-5'>
                      <div className='flex min-w-0 flex-col gap-5 lg:flex-row lg:items-start'>
                          <div className='min-w-0 flex-1'>
                              <h2 className='text-lg font-medium text-[#2c2c2c]'>{r.type}</h2>
                              <p className='mt-1 text-sm text-[#525252]'>• up to {r.maxGuests} guests</p>
                              <img src={r.image} alt="" width="150px" className='h-40 w-full rounded-xl object-cover sm:h-32 sm:w-48 lg:h-28 lg:w-44' />
                              <div className='mt-3 flex flex-wrap gap-2'> {r.amenities.map((arr, i) => (
                                      <span className='h-fit rounded-3xl bg-[#E9ECEF] px-3 py-1.5 text-xs sm:text-sm'>
                                          {arr}
                                      </span>))}
                              </div>
                          </div>
                          <div className='flex flex-row items-center justify-between gap-28 border-t pt-4 lg:w-48 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0'>
                            <div className='lg:text-right'>
                              <p className='text-2xl font-bold text-[#1b4965]'>#{r.pricePerNight}</p>
                              <span className='text-sm text-[#525252]'>per night</span>
                            </div>
                          <button className={`shrink-0 rounded-xl px-5 py-2 text-sm font-medium transition ${isSelected ? "bg-[#2C2C2C] hover:bg-red-500 text-white" : "bg-[#f6be3a] text-[#2c2c2c] hover:opacity-90"}`}
                            onClick={() => isSelected ? removeRoom(r._id) : addRoom(r)}>
                            {isSelected ? "Remove" : "Add Room"}
                          </button>
                          </div>
                      </div>
                  </div>
              )
            }
          )}</div>
        </div>
    </div>
  )
}

export default SelectRoom