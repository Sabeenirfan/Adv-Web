import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
  const navigate = useNavigate()
  return (
    <div className="bg-gradient-to-b from-pink-50 to-purple-50 pt-14 px-6 text-gray-800 border-t border-pink-100">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-12">
        {/* Left Section - Logo and Description */}
        <div className="space-y-6 sm:space-y-10">
          <div className='text-3xl font-bold mx-auto sm:mx-0 mb-4'>
            <span className='bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent'>Lumina</span>
            <span className='text-gray-800'> Skin</span>
          </div>
          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Your trusted partner for premium skincare. We bring you the finest products to reveal your natural radiance and achieve healthy, glowing skin.
          </p>
        </div>

        {/* Middle Section - Company Links */}
        <div className="space-y-6 sm:space-y-10">
          <h4 className="text-xl font-bold text-pink-500 mb-5">COMPANY</h4>
          <ul className="space-y-4 text-gray-600">
            <li onClick={()=>{navigate('/')}} className="hover:text-pink-500 transition-all duration-300 cursor-pointer">Home</li>
            <li onClick={()=>{navigate('/about')}} className="hover:text-pink-500 transition-all duration-300 cursor-pointer">About Us</li>
            <li className="hover:text-pink-500 transition-all duration-300 cursor-pointer">Shipping & Returns</li>
            <li className="hover:text-pink-500 transition-all duration-300 cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* Right Section - Contact Information */}
        <div className="space-y-6 sm:space-y-10">
          <h4 className="text-xl font-bold text-pink-500 mb-5">GET IN TOUCH</h4>
          <ul className="space-y-4 text-gray-600">
            <li className="hover:text-pink-500 transition-all duration-300">+92-300-1234567</li>
            <li className="hover:text-pink-500 transition-all duration-300">hello@luminaskin.com</li>
            <li className="hover:text-pink-500 transition-all duration-300">Mon-Sat: 9 AM - 6 PM</li>
          </ul>
        </div>
      </div>

      {/* Divider and Copyright */}
      <div className="mt-12">
        <hr className="border-pink-200" />
        <p className="text-sm text-center text-gray-600 py-5">
          &copy; 2025 Lumina Skin - All Rights Reserved. Made with 💖 for Beautiful Skin
        </p>
      </div>
    </div>
  )
}

export default Footer
