import React from 'react'

const page = () => {
  return (
    <div className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* left side text*/}
        <div>
        <h1 className="text-5xl font-bold text-black-900 mb-6 leading-tight">When your tech stops <br/>working, we start</h1>
        <p className="text-gray-700 text-lg mb-8">At uBreakFix by Asurion, we offer quality repairs <br/>
        and services for the devices you depend on most.</p>

        {/* cards */}
        <div className='grid grid-cols-2 sm:grid-cols-4 gap-4 '>
        <div className='border rounded-xl p-4 bg-white hover:shadow-md transition flex flex-col items-center'>
          <img src="/images/iPhone-5c.png" alt="phone" className='mx-auto w-16 h-16 object-contain'/>
          <p className='mt-2 font-medium'> iPhone 5C</p>
        </div>

        <div className='border rounded-xl p-4 bg-white hover:shadow-md transition flex flex-col items-center'>
          <img src="/images/iPhone_5.png" alt="phone" className='mx-auto w-16 h-16 object-contain'/>
          <p className='mt-2 font-medium'> iPhone 5</p>
        </div>

        <div className='border rounded-xl p-4 bg-white hover:shadow-md transition flex flex-col items-center'>
          <img src="/images/iPhone-3g.png" alt="phone" className='mx-auto w-16 h-16 object-contain'/>
          <p className='mt-2 font-medium'> iPhone 3G</p>
        </div>

        <div className='border rounded-xl p-4 bg-white hover:shadow-md transition flex flex-col items-center'>
          <img src="/images/iPhone-3gs.png" alt="phone" className='mx-auto w-16 h-16 object-contain'/>
          <p className='mt-2 font-medium'> iPhone 3GS</p>
        </div>
      </div>
      </div>
      {/* right image */}
      <div className='flex justify-center md:justify-end'>
        <img src="/images/using-phone.webp" alt="Phone repair"
        className='w-full max-w-lg rounded-xl shadow-md object-cover'/>
      </div>
    </div>
    </div>
  )
}

export default page