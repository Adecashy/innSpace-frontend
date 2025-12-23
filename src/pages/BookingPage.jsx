import React, { useContext, useEffect, useState } from 'react'
import { hotelContext } from '../contexts/hotelContext'
import { useNavigate, useParams } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faLocationDot } from '@fortawesome/free-solid-svg-icons'
import { faStar } from '@fortawesome/free-regular-svg-icons'
import StepIndicator from './Components/StepIndicator'
import SelectRoom from './Components/SelectRoom'
import GuestDetails from './Components/GuestDetails'

const BookingPage = () => {
    const { hotel, fetchSingleHotel } = useContext(hotelContext)
    const { id } = useParams()
    const navigate = useNavigate()
    const [currentStep, setCurrentStep] = useState(1)
    const [bookingInfo, setBookingInfo] = useState({
        room: null,
        guests: {
            fullName: "",
            email: "",
            phone: ""
        },
        payment: {
            reference: ""
        }
    })

    const nextStep = () => {
        if (currentStep < 4) {
            setCurrentStep(prev => prev + 1)
        }
    }

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(prev => prev - 1)
        }
    }

    useEffect(() => {
        fetchSingleHotel(id)
    },[id])

    const backToSinglePage = () => {
        navigate(`/hotels/${id}`)
    }

  return (
    <div className='p-8 bg-[#F8F9FA]'>
        <button onClick={backToSinglePage} className='mt-4 mb-8 w-22 px-3 flex justify-between items-center py-1.5 rounded-2xl hover:bg-[#f6be3a]'><FontAwesomeIcon className='text-sm' icon={faArrowLeft} /> Back</button>
        <h1>{hotel?.name}</h1>
        <div className='flex items-center mt-2'>
            <span className='flex gap-1  px-5 py-1 w-[80px] rounded-2xl bg-[#F8F2E2] items-center'><FontAwesomeIcon className='text-[#f6be3a]' icon={faStar} />{hotel?.rating}</span>
            <p className='text-[#4F4F4F] mb-2 items-center mt-2 ml-2'> • <FontAwesomeIcon icon={faLocationDot} />{hotel?.location.city}, {hotel?.location.country}</p>
        </div>

        <div className='mt-6'>
            <StepIndicator currentStep={currentStep}/>
        </div>
        <div className='mt-6 flex justify-between'>
            <div>
                {currentStep === 1 && (
                    <SelectRoom bookingData={bookingInfo} setBookingData={setBookingInfo} />
                )}

                {currentStep === 2 && (
                    <GuestDetails />
                )}
            </div>
            <div className='bg-white w-120 h-fit sticky top-6 self-start p-6 shadow-md rounded-2xl'>
                <h2 className='text-xl font-thin mb-4'>Booking Summary</h2>
                <div className='border-b w-9.5/10 m-auto py-5'>
                    <h1 className='text-xl mb-1'>{hotel?.name}</h1>
                    <p className='text-[#525252]'>{hotel?.location.city}, {hotel?.location.country}</p>
                </div>
                <div className='border-b w-9.5/10 m-auto py-5'>
                    <div className='flex justify-between mb-2 text-[#525252]'>
                        <p>Check-in:</p>
                        <p>Dec 20</p>
                    </div>
                    <div className='flex justify-between mb-2 text-[#525252]'>
                        <p>Check-out:</p>
                        <p>Dec 22</p>
                    </div>
                    <div className='flex justify-between mb-2 text-[#525252]'>
                        <p>Nights:</p>
                        <p>2</p>
                    </div>
                    <div className='flex justify-between mb-2 text-[#525252]'>
                        <p>Guests:</p>
                        <p>2</p>
                    </div>
                </div>
                <div className='border-b w-9.5/10 m-auto py-5'>
                    <p className='font-bold'>Selected Rooms:</p>
                </div>
                <div className='border-b w-9.5/10 m-auto py-5'>
                    <div className='flex justify-between mb-2 text-[#525252]'>
                        <p>Subtotal</p>
                    </div>
                    <div className='flex justify-between mb-2 text-[#525252]'>
                        <p>Service fee</p>
                    </div>
                    <div className='flex justify-between mb-2 text-[#525252]'>
                        <p>Taxes(10%)</p>
                    </div>
                </div>
            </div>
        </div>
        
        <button onClick={prevStep} disabled={currentStep === 1} className='bg-[#ffffff] text-[#1b4965] border px-6 py-2 rounded-2xl mt-8 mr-38'>Previous</button>
        {currentStep < 4 && (
            <button onClick={nextStep} className='bg-[#1b4965] text-white px-6 py-2 rounded-2xl'>Continue</button>
        )}
    </div>
  )
}

export default BookingPage