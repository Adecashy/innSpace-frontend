import React, { useCallback, useContext, useEffect, useState } from 'react'
import { hotelContext } from '../contexts/hotelContext'
import { data, useNavigate, useParams } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faLocationDot } from '@fortawesome/free-solid-svg-icons'
import { faStar } from '@fortawesome/free-regular-svg-icons'
import StepIndicator from './Components/StepIndicator'
import SelectRoom from './Components/SelectRoom'
import GuestDetails from './Components/GuestDetails'
import { bookingContext } from '../contexts/BookingContext'
import { toast } from 'sonner'
import Footer from '../components/layouts/Footer'
import PaymentStep from './Components/Payment'

const BookingPage = () => {
    const { hotel, fetchSingleHotel } = useContext(hotelContext)
    const { checkInDate, checkOutDate, nights, guest, selectedRooms, removeRoom } = useContext(bookingContext)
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

    const noOfSelectedRooms = selectedRooms.length
    const subtotal = selectedRooms.reduce((acc, roomId) => {
        const room = hotel.rooms.find((r) => r._id === roomId)
        return acc + Number(room?.pricePerNight || 0)
    }, 0) * nights
    const SERVICE_FEE_RATE = 0.001
    const TAX_RATE = 0.02

    const serviceFee = subtotal * SERVICE_FEE_RATE
    const tax = subtotal * TAX_RATE

    const total = subtotal + serviceFee + tax

    const nextStep = () => {
        if (currentStep === 1 && selectedRooms.length === 0) {
            toast.error("Please select at least one room to continue");
            return;
        }
        setCurrentStep(prev => prev + 1)
    }

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(prev => prev - 1)
        }
    }

    const handleGuestSubmit = useCallback((data) => {
        setBookingInfo(prev => ({
            ...prev,
            guests: data
        }))
        console.log(data)
        nextStep()
    }, [])

    useEffect(() => {
        fetchSingleHotel(id)
    },[id])

    const backToSinglePage = () => {
        navigate(`/hotels/${id}`)
    }

  return (
    <div>
        <div className='w-full overflow-x-hidden bg-[#F8F9FA] px-4 py-6 sm:px-6 lg:px-8'>
            <button onClick={backToSinglePage} className='mt-2 mb-6 px-3 py-2 flex gap-2 items-center rounded-2xl hover:bg-[#f6be3a] transition'><FontAwesomeIcon className='text-sm' icon={faArrowLeft} /> Back</button>
            <div className='mb-6'>
                <h1 className='text-2xl sm:text-3xl font-semibold text-[#2c2c2c]'>{hotel?.name}</h1>
                <div className='flex flex-wrap items-center gap-2 mt-2'>
                    <span className='flex gap-1 px-4 py-1.5 rounded-2xl bg-[#F8F2E2] items-center'><FontAwesomeIcon className='text-[#f6be3a]' icon={faStar} />{hotel?.rating}</span>
                    <p className='text-sm sm:text-base text-[#4F4F4F] items-center gap-1'> • <FontAwesomeIcon icon={faLocationDot} />{hotel?.location.city}, {hotel?.location.country}</p>
                </div>
            </div>
            <div className='mt-4 w-full min-w-0'>
                <StepIndicator currentStep={currentStep}/>
            </div>
            <div className='mt-6 flex w-full min-w-0 flex-col gap-8 lg:flex-row'>
                <div className='w-full min-w-0 flex-1'>
                    {currentStep === 1 && (
                        <SelectRoom bookingData={bookingInfo} setBookingData={setBookingInfo} />
                    )}

                    {currentStep === 2 && (
                        <GuestDetails onSubmit={handleGuestSubmit} />
                    )}

                    {currentStep === 3 && (
                        <PaymentStep hotelId={hotel._id} roomIds={selectedRooms} checkInDate={checkInDate} checkOutDate={checkOutDate} guests={guest} />
                    )}
                </div>
                <div className='w-full rounded-2xl bg-white p-4 shadow-md sm:p-6 lg-[420px] lg:shrink-0 lg:sticky lg:top-6 xl:w-[480px]'>
                    <h2 className='text-xl font-thin mb-4'>Booking Summary</h2>
                    <div className='border-b w-full py-5'>
                        <h1 className='text-xl mb-1'>{hotel?.name}</h1>
                        <p className='text-[#525252]'>{hotel?.location.city}, {hotel?.location.country}</p>
                    </div>
                    <div className='border-b w-full py-5'>
                        <div className='flex justify-between gap-4 mb-2 text-[#525252]'>
                            <p>Check-in:</p>
                            <p>{checkInDate}</p>
                        </div>
                        <div className='flex justify-between gap-4 mb-2 text-[#525252]'>
                            <p>Check-out:</p>
                            <p>{checkOutDate}</p>
                        </div>
                        <div className='flex justify-between gap-4 mb-2 text-[#525252]'>
                            <p>Nights:</p>
                            <p>{nights}</p>
                        </div>
                        <div className='flex justify-between gap-4 mb-2 text-[#525252]'>
                            <p>Guests:</p>
                            <p>{guest}</p>
                        </div>
                    </div>
                    <div className='border-b w-full py-5'>
                        <p className='font-bold mb-4'>Selected Rooms: ({noOfSelectedRooms}) </p>
                        {selectedRooms.length === 0 && <p className='text-[#525252]'>No rooms selected</p>}

                        {selectedRooms.map((roomId) => {
                            const room = hotel.rooms.find((r) => r._id === roomId)
                            if (!room) return null
                            return (
                                <div key={room._id} className='flex flex-col gap-4 bg-[#F8F9FA] p-4 rounded-2xl mb-4'>
                                    <div className='flex justify-between gap-4'>
                                        <div className='min-w-0'>
                                            <h1 className='font-medium'>{room.type}</h1>
                                            {/* <p className='text-sm text-[#9E9E9F]'>Room 1</p> */}
                                            <p className='text-[#9E9E9F]'>#{room.pricePerNight} x {nights} nights</p>
                                        </div>
                                        <div className='shrink-0'>
                                            <h2 className='font-medium'>#{room.pricePerNight}</h2>
                                        </div>
                                    </div>
                                    <button className="text-[#2C2C2C] border py-2 rounded-2xl text-center font-bold hover:text-red-500 disabled:cursor-not-allowed disabled:hover:text-[#2c2c2c]"
                                    disabled={currentStep !== 1}
                                    onClick={() => removeRoom(room._id)}>X Remove Room</button>
                                </div>
                            )
                        })}
                    </div>
                    <div className='border-b w-full py-5'>
                        <div className='flex justify-between gap-4 mb-2 text-[#525252]'>
                            <p>Subtotal</p>
                            <p>#{subtotal}</p>
                        </div>
                        <div className='flex justify-between gap-4 mb-2 text-[#525252]'>
                            <p>Service fee</p>
                            <p>#{serviceFee}</p>
                        </div>
                        <div className='flex justify-between gap-4 mb-2 text-[#525252]'>
                            <p>Taxes(2%)</p>
                            <p>#{tax}</p>
                        </div>
                    </div>
                    <div className='w-full py-5'>
                        <div className='flex justify-between gap-4'>
                            <p className='text-lg text-[#525252]'>Total</p>
                            <p className='text-2xl font-semibold'>#{total}</p>
                        </div>
                    </div>
                    <div className=' w-full'>
                        <div className='bg-[#E9F6EF] border border-[#C3E7D3] px-4 sm:px-6 py-4 rounded-2xl'>
                            <p className='text-sm sm:text-base text-[#5DB56D]'>✓ No hidden fees</p>
                            <p className='text-sm sm:text-base text-[#5DB56D]'>✓ Free cancellation within 24 hours</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className='mt-8 flex w-full flex-col-reverse gap-3 sm:flex-row sm:justify-end'>
                <button 
                    onClick={prevStep}
                    disabled={currentStep === 1} 
                    className='w-full rounded-2xl border bg-[#ffffff] px-6 py-2 text-[#1b4965] cursor-pointer disabled:cursor-not-allowed disabled:hover:bg-[#ededed] sm:w-auto'>Previous
                </button>
                {currentStep < 4 && (
                    <button 
                        type={currentStep === 2 ? "submit" : "button"}
                        form={currentStep === 2 ? "guest-form" : undefined}
                        onClick={nextStep}
                        className='w-full rounded-2xl bg-[#1b4965] px-6 py-2 cursor-pointer text-white sm:w-auto'>Continue
                    </button>
                )}
            </div>
        </div>
        <Footer />    
    </div>
  )
}

export default BookingPage