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
            <div className=' flex flex-col gap-16 w-4/5 m-auto px-64 py-16'>
                <div className='w-200 text-center' >
                    <h2 className='text-5xl text-[#ffffff] m-8'>Find Your Perfect Stay</h2>
                    <p className='text-xl text-[#b8c8d1]'>Transparent pricing, no hidden fees, and accessible for everyone</p>
                </div>
                <div className='bg-[#ffffff] flex flex-col p-8 rounded-2xl gap-4'>
                    <div className='flex justify-between w-full'>
                        <input className='border border-[#b8c8d1] p-2 rounded-xl' type="text" placeholder='where are you staying'/>
                        <input className='border border-[#b8c8d1] p-2 rounded-xl' type="date" />
                        <input className='border border-[#b8c8d1] p-2 rounded-xl' type="date" />
                        <select className='border border-[#b8c8d1] p-2 rounded-xl' name="" id="">
                            <option value="">Guests</option>
                            <option value="adults">Adults</option>
                            <option value="children">Children</option>
                            <button>Done</button>
                        </select>
                    </div>
                    <div className='bg-[#f6be3a] px-68 py-3 text-center rounded-xl'>
                        <button>Search Hotels</button>
                    </div>
                </div>
            </div>
        </section>
        <section className='bg-[#f8f9fa] py-16'>
            <div className='flex justify-between w-9/10 m-auto'>
                <div>
                    <h2 className='text-2xl mb-2'>Trending Destinations</h2>
                    <p className='text-[#4f4f4f] text-lg mb-6'>Popular locations for your next adventure</p>
                </div>
                <div>
                    <button className='hover:bg-[#f6be3a] px-4 py-2 rounded-4xl border border-[#b8c8d1]'>View All</button>
                </div>
            </div>
            <div className='flex w-9/10 m-auto items-center justify-between'>
                <div className='bg-[url(../src/assets/dubai-view.jpeg)] bg-no-repeat bg-cover rounded-2xl w-75 h-75 relative'>
                    <p className='absolute top-60 left-22 text-xl text-[#ffffff]'>Dubai Hotels</p>
                </div>
                <div className='bg-[url(../src/assets/london-view.jpeg)] bg-no-repeat bg-cover rounded-2xl w-75 h-75 relative'>
                    <p className='absolute top-60 left-22 text-xl text-[#ffffff]'>London Hotels</p>
                </div>
                <div className='bg-[url(../src/assets/paris-view.jpeg)] bg-no-repeat bg-cover rounded-2xl w-75 h-75 relative'>
                    <p className='absolute top-60 left-22 text-xl text-[#ffffff]'>Paris Hotels</p>
                </div>
                <div className='bg-[url(../src/assets/tokyo-view.jpeg)] bg-no-repeat bg-cover rounded-2xl w-75 h-75 relative'>
                    <p className='absolute top-60 left-22 text-xl text-[#ffffff]'>Tokyo Hotels</p>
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
                    <section className='grid grid-cols-3 gap-8 w-4/5 m-auto'>
                        {
                            hotels.map((ele, index) => (
                                <a href={`/hotels/${ele._id}`} className='flex flex-col shadow-md rounded-2xl' key={index}>
                                    <img className='rounded-t-2xl' src={ele.images[0]} alt="" width="" />
                                    <div className='px-4 py-6'>
                                        <h1 className='text-xl text-[#2c2c2c] mb-2'>{ele.name}</h1>
                                        <p className='text-[#9d9d9d] mb-2 items-center'><FontAwesomeIcon icon={faLocationDot} />
                                            {ele.location.city}, {ele.location.country}</p>
                                        <span className='flex gap-1 px-5 py-1 rounded-2xl items-center'><FontAwesomeIcon className='text-[#f6be3a]' icon={faStar} />
                                            {ele.rating}</span>
                                        <p className='flex flex-row gap-1 mt-2'> {
                                            ele.amenities.map((arr, i) => (
                                                <div>
                                                    <span className='bg-[#62b6cb] px-3 py-1 rounded-3xl text-sm text-[#ffffff]'>{arr}</span>
                                                </div>
                                            ))
                                            }
                                        </p>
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
            <div className='w-200 m-auto text-center py-12'>
                <h2 className='text-2xl font-semibold text-[#2c2c2c] mb-3'>Why Choose InnSpace?</h2>
                <p className='text-[#4f4f4f] text-xl'>Simple, transparent, and accessible booking</p>
            </div>
            <div className='flex w-4/5 m-auto gap-8 mt-8 mb-16'>
                <div className='border border-[#e0e4e8] w-100 text-center px-4 py-6 pt-16 rounded-2xl'>
                    <span className='p-4 items-center rounded-full bg-[#fef7e6]'><FontAwesomeIcon className='text-[#f6be3a]' icon={faShield} /></span>
                    <h2 className='text-2xl text-[#2c2c2c] mt-5 mb-2'>No Hidden Fees</h2>
                    <p className='text-[#4f4f4f] text-xl'>See the total price upfront. What you see is what you pay.</p>
                </div>
                <div className='border border-[#e0e4e8] w-100 text-center px-4 py-6 pt-16 rounded-2xl'>
                    <span className='p-4 rounded-full bg-[#eef7f9]'><FontAwesomeIcon className='text-[#62b6cb]' icon={faAward} /></span>
                    <h2 className='text-2xl text-[#2c2c2c] mt-5 mb-2'>Best Price Guarantee</h2>
                    <p className='text-[#4f4f4f] text-xl'>We match the lowest prices and ensure you get the best deal.</p>
                </div>
                <div className='border border-[#e0e4e8] w-100 text-center px-4 py-6 pt-16 rounded-2xl'>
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