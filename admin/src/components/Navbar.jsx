import React from 'react'
import { assets } from '../assets/assets'

const Navbar = ({ setToken }) => {
    return (
        <div className='flex items-center py-2 px-[4%] justify-between'>
            <h1 className="w-[max(10%, 80px)] text-3xl text-gray-700 prata-regular">
                <span className="text-blue-500 prata-regular">D r a f t</span> z e r o
                <span className="text-red-500 prata-regular"> .</span>
            </h1>
            <button onClick={() => setToken('')} className='cursor-pointer bg-gray-600 text-white px-5 py-2 sm:px-7 sm:py-2 rounded-full text-xs sm:text-sm'>Logout</button>
        </div>
    )
}

export default Navbar
