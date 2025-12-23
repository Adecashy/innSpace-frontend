import { faFacebookF, faInstagram, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope } from '@fortawesome/free-regular-svg-icons'
import { faLocation, faLocationDot, faPhone } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

const Footer = () => {
  return (
    <div>
        <div className='flex gap-12 p-8 border-t border-[#e0e4e8]'>
            <div>
                <h2>InnSpace</h2>
                <p>Making every stay simple, fair, and accessible for everyone.</p>
                <span><FontAwesomeIcon icon={faFacebookF} /></span>
                <span><FontAwesomeIcon icon={faTwitter} /></span>
                <span><FontAwesomeIcon icon={faInstagram} /></span>
            </div>
            <div className='flex justify-between w-full'>
                <div>
                    <h1>Quick Links</h1>
                    <p>Home</p>
                    <p>Search Hotels</p>
                    <p>My Favorites</p>
                    <p>My Account</p>
                </div>
                <div>
                    <h1>Support</h1>
                    <p>Booking Guide</p>
                    <p>Privacy and Security</p>
                    <p>Accessibilty Information</p>
                    <p>Refund Policy</p>
                </div>
                <div>
                    <h1>Contact Us</h1>
                    <p><FontAwesomeIcon icon={faPhone} />+234 801 123 2462</p>
                    <p><FontAwesomeIcon icon={faEnvelope} />support@innspace.com</p>
                    <p><FontAwesomeIcon icon={faLocationDot} />Ibadan, Nigeria</p>
                </div>
            </div>
        </div>
        <div className='w-9/10 m-auto border-t border-[#e0e4e8] p-8 text-center'>
            <p>© 2025 InnSpace. All rights reserved. | Built with accessibility in mind.</p>
        </div>
    </div>
  )
}

export default Footer