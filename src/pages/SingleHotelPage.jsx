import React, { useContext, useEffect } from 'react'
import { hotelContext } from '../contexts/hotelContext'
import { useNavigate, useParams } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faLocationDot } from '@fortawesome/free-solid-svg-icons'
import HotelImageSlider from './Components/HotelImageSlider'
import { faStar } from '@fortawesome/free-regular-svg-icons'
import { userContext } from '../contexts/userContext'
import Footer from '../components/layouts/Footer'
import { toast } from 'sonner'

const SingleHotelPage = () => {
    const { hotel, fetchSingleHotel } = useContext(hotelContext)
    const { profile, getUserProfile } = useContext(userContext)
    const { id } = useParams()
    const navigate = useNavigate()
   
    useEffect(() => {
        fetchSingleHotel(id)
        getUserProfile()
    },[id])

    const backToHome = () => {
        if (profile?._id) {
            navigate("/dashboard")
        }
        else {
            navigate("/")
        }
    }
    const goToBook = () => {
        if (profile?._id) {
            navigate(`/hotels/${id}/book`)
        } else {
            toast.error("kindly login to perform this action")
        }
    }

  return (
    <div>
        <div className='bg-[#F8F9FA] px-4 py-6 sm:px-6 lg:px-8'>
            <button onClick={backToHome} className='mb-6 flex items-center gap-2 rounded-2xl px-4 py-2 text-sm transition hover:bg-[#f6be3a]'><FontAwesomeIcon className='text-sm' icon={faArrowLeft} />  {profile?._id ? "Back To Dashboard" : "Back To Home"}</button>
            <div className='mx-auto w-full max-w-7xl'>
                <HotelImageSlider images={hotel?.images} />
                <section className='mt-6 sm:mt-8'>
                    <h1 className='text-2xl font-semibold text-[#2c2c2c] sm:text-3xl'>{hotel?.name}</h1>
                    <div className='mt-3 flex flex-wrap items-center gap-2'>
                        <span className='flex items-center gap-1 px-4 py-1.5 rounded-2xl bg-[#F8F2E2]'><FontAwesomeIcon className='text-[#f6be3a]' icon={faStar} />{hotel?.rating}</span>
                        <p className='flex text-[#4F4F4F] items-center gap-1 text-sm sm:text-base'><FontAwesomeIcon icon={faLocationDot} /><span>{hotel?.location.city},{" "} {hotel?.location.country}</span></p>
                    </div>
                    <div className='mt-8'>
                        <h2 className='text-xl font-semibold text-[#2c2c2c]'>About This Hotel</h2>
                        <p className='mt-3 max-w-4xl leading-7 text-[#525252]'>{hotel?.description}</p>
                    </div>
                    <div className='mt-8'>
                        <h2 className='text-xl font-semibold text-[#2c2c2c]'>Amenities</h2>
                        <div className='mt-3 flex flex-wrap gap-2'> {hotel?.amenities.map((amenity, i) => (
                            <span key={i} className='bg-[#62b6cb] px-3 py-1.5 rounded-3xl text-xs text-[#ffffff] sm:text-sm'>
                                {amenity}
                            </span>
                            ))}
                        </div>
                    </div>
                    <div className='mt-10 grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_320px]'>
                        <div className='min-w-0'>
                            <h2 className='mb-4 text-2xl font-semibold text-[#2c2c2c]'>Rooms</h2>
                            <div className='flex flex-col gap-5'>{hotel?.rooms.map((r, i) => (
                                <div className='w-full min-w-0 bg-[#ffffff] rounded-2xl p-4 shadow-sm sm:p-5'>
                                    <div className='flex min-w-0 flex-col gap-5 md:flex-row md:justify-between'>
                                        <div className='min-w-0 flex-1'>
                                            <h3 className='text-lg font-semibold text-[#2c2c2c]'>{r.type}</h3>
                                            <p className='mt-1 text-sm text-[#525252]'>• up to {r.maxGuests} guests</p>
                                            <img src={r.image} alt={r.type} width="150px" className='mt-4 h-48 w-full rounded-xl object-cover sm:h-56 md:h-40 md:w-60' />
                                            <div className='flex flex-wrap gap-2 mt-4'> {r.amenities.map((amenity, i) => (
                                                <span key={i} className='bg-[#62b6cb] px-3 py-1.5 rounded-3xl text-xs text-[#2c2c2c] sm:text-sm'>
                                                    {amenity}
                                                </span>))}
                                            </div>
                                        </div>
                                        <div className='flex shrink-0 flex-row items-end justify-between gap-2 md:w-44 md:flex-col md:items-end md:justify-start'>
                                            <p className='text-2xl text-[#1b4965] font-bold sm:text-3xl'>#{r.pricePerNight}</p>
                                            <span className='text-sm text-[#525252]'>per night</span>
                                        </div>
                                    </div>
                                    <div className='mt-6 flex justify-end'>
                                        <button onClick={goToBook} className='w-full rounded-2xl bg-[#f6be3a] px-5 py-2.5 text-sm font-medium text-[#2c2c2c] transition hover:opacity-90 sm:w-auto'>Book This Room</button>
                                    </div>
                                </div>))}
                            </div>
                        </div>
                        <aside className='h-fit rounded-2xl border border-[#c3e7d3] bg-[#e9f6ef] p-5 xl:sticky xl:top-6'>
                        <p className='text-sm text-[#5DB56D] sm:text-base'>✓ No hidden fees</p>
                        <p className='mt-2 text-sm text-[#5DB56D] sm:text-base'>✓ Free cancellation within 24 hours</p>
                        </aside>
                    </div>
                </section>
            </div>
        </div>
        <Footer />            
    </div>
  )
}

export default SingleHotelPage