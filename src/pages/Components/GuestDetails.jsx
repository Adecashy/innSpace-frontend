import React from 'react'

const GuestDetails = () => {
  return (
    <div>
        <div className='bg-[#ffffff] flex shadow-md w-200 flex-col p-8 pb-10 rounded-2xl gap-4'>
            <h1 className='text-xl'>Guest Information</h1>
            <div className='flex flex-col w-full'>
                <div className='flex flex-col mb-4 gap-1'>
                    <label htmlFor="">Full Name</label>
                    <input className='border border-[#b8c8d1] p-2 rounded-xl' type="text" placeholder='John Doe' />
                </div>
                <div className='flex flex-col mb-4 gap-1'>
                    <label htmlFor="">Email Address</label>
                    <input className='border border-[#b8c8d1] p-2 rounded-xl' type="text" placeholder='johndoe@dev.com' />
                </div>
                <div className='flex flex-col mb-4 gap-1'>
                    <label htmlFor="">Phone Number</label>
                    <input className='border border-[#b8c8d1] p-2 rounded-xl' type="text" placeholder='+234 8012301221' />
                </div>
                <div className='flex flex-col mb-4 gap-1'>
                    <label htmlFor="">Special Requests (Optional)</label>
                    <textarea rows={5}
                     placeholder='Any Special requirements or accessibility needs?'
                     className='border border-[#b8c8d1] p-2 rounded-xl'
                     type="text" />
                </div>
            </div>
        </div>
    </div>
  )
}

export default GuestDetails