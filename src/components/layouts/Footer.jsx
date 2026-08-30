import { faFacebookF, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope } from '@fortawesome/free-regular-svg-icons'
import { faLocation, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const Footer = () => {
  return (
    <footer>
        <div className='border-t border-[#e0e4e8]'>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10'>
                <div>
                    <h2 className='text-xl font-semibold mb-3'>InnSpace</h2>
                    <p className='text-[#4f4f4f] mb-5 max-w-sm'>Making every stay simple, fair, and accessible for everyone.</p>
                    <div className='flex gap-4'>
                        <span className='cursor-pointer'><FontAwesomeIcon icon={faFacebookF} /></span>
                        <span className='cursor-pointer'><FontAwesomeIcon icon={faTwitter} /></span>
                        <span className='cursor-pointer'><FontAwesomeIcon icon={faInstagram} /></span>
                    </div>
                </div>
                <div>
                    <h1 className='font-semibold text-lg mb-4'>Quick Links</h1>
                    <div className='flex flex-col gap-2 text-[#4f4f4f]'>
                        <p className='cursor-pointer hover:text-[#1b4965]'>Home</p>
                        <p className='cursor-pointer hover:text-[#1b4965]'>Search Hotels</p>
                        <p className='cursor-pointer hover:text-[#1b4965]'>My Favorites</p>
                        <p className='cursor-pointer hover:text-[#1b4965]'>My Account</p>
                    </div>
                </div>
                <div>
                    <h1 className='font-semibold text-lg mb-4'>Support</h1>
                    <div className='flex flex-col gap-2 text-[#4f4f4f]'>
                        <p className='cursor-pointer hover:text-[#1b4965]'>Booking Guide</p>
                        <p className='cursor-pointer hover:text-[#1b4965]'>Booking Guide</p>
                        <p className='cursor-pointer hover:text-[#1b4965]'>Privacy and Security</p>
                        <p className='cursor-pointer hover:text-[#1b4965]'>Accessibilty Information</p>
                        <p className='cursor-pointer hover:text-[#1b4965]'>Refund Policy</p>
                    </div>
                </div>
                <div>
                    <h1 className='font-semibold text-lg mb-4'>Contact Us</h1>
                    <div className='flex flex-col gap-2 text-[#4f4f4f]'>
                        <p className='flex items-center gap-3'><FontAwesomeIcon icon={faPhone} />+234 801 123 2462</p>
                        <p className='flex items-center gap-3 break-all'><FontAwesomeIcon icon={faEnvelope} />support@innspace.com</p>
                        <p className='flex items-center gap-3'><FontAwesomeIcon icon={faLocationDot} />Abuja, Nigeria</p>
                    </div>
                </div>
            </div>
        </div>
        <div className='border-t border-[#e0e4e8] px-4 sm:px-6 lg:px-8 py-6 text-center'>
            <p className='text-sm sm:text-base text-[#4f4f4f]'>© {new Date().getFullYear()} InnSpace. All rights reserved. | Built with accessibility in mind.</p>
        </div>
    </footer>
  )
}

export default Footer