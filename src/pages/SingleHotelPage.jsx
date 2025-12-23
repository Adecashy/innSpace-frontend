import React, { useContext, useEffect } from 'react'
import { hotelContext } from '../contexts/hotelContext'
import { useNavigate, useParams } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faLocationDot } from '@fortawesome/free-solid-svg-icons'
import HotelImageSlider from './Components/HotelImageSlider'
import { faStar } from '@fortawesome/free-regular-svg-icons'

const SingleHotelPage = () => {
    const { hotel, fetchSingleHotel } = useContext(hotelContext)
    const { id } = useParams()
    const navigate = useNavigate()
   
    useEffect(() => {
        fetchSingleHotel(id)
    },[id])

    const backToHome = () => {
        navigate("/")
    }
    const goToBook = () => {
        navigate(`/hotels/${id}/book`)
    }

  return (
    <div className='p-8 bg-[#F8F9FA]'>
        <button onClick={backToHome} className='mt-4 mb-8 w-40 px-3 flex justify-between items-center py-1.5 rounded-2xl hover:bg-[#f6be3a]'><FontAwesomeIcon className='text-sm' icon={faArrowLeft} />   Back to Home</button>
        <HotelImageSlider images={hotel?.images} />
        <div className='mt-8'>
            <h1>{hotel?.name}</h1>
            <span className='flex gap-1 mt-2 px-5 py-1 w-[80px] rounded-2xl bg-[#F8F2E2] items-center'><FontAwesomeIcon className='text-[#f6be3a]' icon={faStar} />{hotel?.rating}</span>
            <p className='text-[#4F4F4F] mb-2 items-center mt-2'><FontAwesomeIcon icon={faLocationDot} />{hotel?.location.city}, {hotel?.location.country}</p>
            <div className='mt-8'>
                <h1>About This Hotel</h1>
                <p>{hotel?.description}</p>
            </div>
            <div className='mt-8'>
                <h1>Amenities</h1>
                <p className='flex flex-row gap-1 mt-2'> {hotel?.amenities.map((arr, i) => (
                    <div>
                        <span className='bg-[#62b6cb] px-3 py-2 rounded-3xl text-sm text-[#ffffff]'>{arr}</span>
                    </div>))}
                </p>
            </div>
            <div className='mt-8 flex justify-between'>
                <div>
                    <h1>Rooms</h1>
                    <p className='mt-2'>{hotel?.rooms.map((r, i) => (
                        <div className='bg-[#ffffff] mb-4 p-4 flex flex-col gap-8 rounded-2xl shadow-sm'>
                            <div className='flex justify-between'>
                                <div>
                                    <h2>{r.type}</h2>
                                    <p>• up to {r.maxGuests} guests</p>
                                    <img src={r.image} alt="" width="150px" className='mt-2' />
                                    <p className='flex flex-row gap-1 mt-4'> {r.amenities.map((arr, i) => (
                                        <div>
                                            <span className='bg-[#62b6cb] px-3 py-2 rounded-3xl text-sm text-[#ffffff]'>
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
                            <button onClick={goToBook} className='px-3 text-sm text-center py-1.5 rounded-2xl bg-[#f6be3a]'>Book This Room</button>
                        </div>
                    ))}</p>
                </div>
                <div className='bg-[#E9F6EF] max-h-20 px-6 py-4 items-center rounded-2xl'>
                    <p className='text-[#5DB56D]'>✓ No hidden fees</p>
                    <p className='text-[#5DB56D]'>✓ Free cancellation within 24 hours</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default SingleHotelPage