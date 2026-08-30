import { faHeart, faStar } from '@fortawesome/free-regular-svg-icons'
import { faAward, faLocationDot, faShield } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React, { useContext, useEffect, useState } from 'react'
import { hotelContext } from '../contexts/hotelContext'

const LandingPage = () => {
    const { hotels, fetchHotels } = useContext(hotelContext)

    useEffect(() => {
        fetchHotels()
    }, [])

  return (
    <div >
        <section className='bg-[#1b4965]'>
            <div className=' flex flex-col gap-16 sm:gap-12 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16'>
                <div className='w-full max-w-3xl mx-auto text-center' >
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl text-[#ffffff] mb-8'>Find Your Perfect Stay</h2>
                    <p className='text-base sm:text-lg lg:text-xl text-[#b8c8d1]'>Transparent pricing, no hidden fees, and accessible for everyone</p>
                </div>
                <div className='bg-[#ffffff] flex flex-col p-4 sm:p-6 rounded-2xl gap-4'>
                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 w-full'>
                        <input className='border border-[#b8c8d1] p-3 rounded-xl w-full' type="text" placeholder='where are you staying'/>
                        <input className='border border-[#b8c8d1] p-3 rounded-xl w-full' type="date" />
                        <input className='border border-[#b8c8d1] p-3 rounded-xl w-full' type="date" />
                        <select className='border border-[#b8c8d1] p-3 rounded-xl w-full' name="" id="">
                            <option value="">Guests</option>
                            <option value="adults">Adults</option>
                            <option value="children">Children</option>
                        </select>
                    </div>
                    <div className='bg-[#f6be3a] w-full py-3 text-center rounded-xl'>
                        <button>Search Hotels</button>
                    </div>
                </div>
            </div>
        </section>
        <section className='bg-[#f8f9fa] py-16'>
            <div className='flex flex-col sm:flex-row sm:justify-between sm:items-center w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
                <div>
                    <h2 className='text-2xl mb-2'>Trending Destinations</h2>
                    <p className='text-[#4f4f4f] text-lg mb-6'>Popular locations for your next adventure</p>
                </div>
                <div>
                    <button className='hover:bg-[#f6be3a] px-4 py-2 mb-3 rounded-4xl border border-[#b8c8d1]'>View All</button>
                </div>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='bg-[url(../src/assets/dubai-view.jpeg)] bg-no-repeat bg-cover rounded-2xl w-full h-64 relative'>
                    <div className='absolute inset-0 flex items-end justify-center pb-6'>
                        <p className='text-xl text-[#ffffff]'>Dubai Hotels</p>
                    </div>
                </div>
                <div className='bg-[url(../src/assets/london-view.jpeg)] bg-no-repeat bg-cover rounded-2xl w-full h-64 relative'>
                    <div className='absolute inset-0 flex items-end justify-center pb-6'>
                        <p className='text-xl text-[#ffffff]'>London Hotels</p>
                    </div> 
                </div>
                <div className='bg-[url(../src/assets/paris-view.jpeg)] bg-no-repeat bg-cover rounded-2xl w-full h-64 relative'>
                    <div className='absolute inset-0 flex items-end justify-center pb-6'>
                        <p className='text-xl text-[#ffffff]'>Paris Hotels</p>
                    </div> 
                </div>
                <div className='bg-[url(../src/assets/tokyo-view.jpeg)] bg-no-repeat bg-cover rounded-2xl w-full h-64 relative'>
                    <div className='absolute inset-0 flex items-end justify-center pb-6'>
                        <p className='text-xl text-[#ffffff]'>Tokyo Hotels</p>
                    </div>
                </div>
            </div>
        </section>
        <section className='py-16'>
            <div className='flex justify-between w-9/10 m-auto'>
                <div>
                    <h2 className='text-2xl mb-2'>Top-Rated Hotels</h2>
                    <p className='text-[#4f4f4f] text-lg mb-6'>Highly recommended by our guests</p>
                </div>
                <div>
                    <button className='hover:bg-[#f6be3a] px-4 py-2 rounded-4xl border border-[#b8c8d1]'>View All</button>
                </div>
            </div>
            {
                hotels.length > 0 ? (
                    <section className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8'>
                        {
                            hotels.map((ele, index) => (
                                <a href={`/hotels/${ele._id}`} className='flex flex-col shadow-md rounded-2xl' key={index}>
                                    <img className='w-full h-56 object-cover rounded-t-2xl' src={ele.images[0]} alt={ele.name} width="" />
                                    <div className='px-4 py-6'>
                                        <h1 className='text-xl text-[#2c2c2c] mb-2'>{ele.name}</h1>
                                        <p className='text-[#9d9d9d] mb-2 items-center'><FontAwesomeIcon icon={faLocationDot} />
                                            {ele.location.city}, {ele.location.country}</p>
                                        <span className='flex gap-1 px-5 py-1 rounded-2xl items-center'><FontAwesomeIcon className='text-[#f6be3a]' icon={faStar} />
                                            {ele.rating}</span>
                                        <div className='flex flex-wrap gap-2 mt-3'> {
                                            ele.amenities.map((arr, i) => (
                                                <div key={i}>
                                                    <span className='bg-[#62b6cb] px-3 py-1 rounded-3xl text-sm text-[#ffffff]'>{arr}</span>
                                                </div>
                                            ))
                                            }
                                        </div>
                                    </div>
                                </a>
                            ))
                        }
                    </section>
                ) : (
                    <div>
                        <h1>No Hotels found</h1>
                    </div>
                )
            }
        </section>
        <section>
            <div className='w-full max-w-3xl mx-auto text-center px-4 py-10 sm:py-12'>
                <h2 className='text-2xl font-semibold text-[#2c2c2c] mb-3'>Why Choose InnSpace?</h2>
                <p className='text-[#4f4f4f] text-xl'>Simple, transparent, and accessible booking</p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 mb-12 sm:mb-16'>
                <div className='border border-[#e0e4e8] w-full text-center px-4 py-10 sm:py-12 rounded-2xl'>
                    <span className='p-4 items-center rounded-full bg-[#fef7e6]'><FontAwesomeIcon className='text-[#f6be3a]' icon={faShield} /></span>
                    <h2 className='text-2xl text-[#2c2c2c] mt-5 mb-2'>No Hidden Fees</h2>
                    <p className='text-[#4f4f4f] text-xl'>See the total price upfront. What you see is what you pay.</p>
                </div>
                <div className='border border-[#e0e4e8] w-full text-center px-4 py-10 sm:py-12 rounded-2xl'>
                    <span className='p-4 rounded-full bg-[#eef7f9]'><FontAwesomeIcon className='text-[#62b6cb]' icon={faAward} /></span>
                    <h2 className='text-2xl text-[#2c2c2c] mt-5 mb-2'>Best Price Guarantee</h2>
                    <p className='text-[#4f4f4f] text-xl'>We match the lowest prices and ensure you get the best deal.</p>
                </div>
                <div className='border border-[#e0e4e8] w-full text-center px-4 py-10 sm:py-12 rounded-2xl'>
                    <span className='p-4 rounded-full bg-[#eef7f9]'><FontAwesomeIcon className='text-[#58af61]' icon={faHeart} /></span>
                    <h2 className='text-2xl text-[#2c2c2c] mt-5 mb-2'>Accessible for All</h2>
                    <p className='text-[#4f4f4f] text-xl'>Designed with everyone in mind. WCAG 2.1 AA compliant.</p>
                </div>
            </div>
        </section>
    </div>
  )
}

export default LandingPage