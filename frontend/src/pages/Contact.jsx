import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const Contact = () => {
  return (
    <div className="px-6 py-6 md:px-12 mt-24 mb-6">
      
      {/* Page Title */}
      <div className="text-center mb-12">
        <Title text1="CONTACT" text2="US" />
      </div>

      {/* Main Contact Content */}
      <div className="flex flex-col md:flex-row gap-12 mb-28 items-center bg-white/60 backdrop-blur-sm p-8 md:p-12 rounded-2xl shadow-lg">
        <img
          className="w-full max-w-[500px] rounded-2xl shadow-md hover:shadow-pink-200 transition duration-300"
          src="https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=800"
          alt="Skincare Store"
        />

        <div className="space-y-8 text-base md:w-1/2">
          <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-xl">
            <h3 className="text-pink-500 text-xl font-bold mb-3 flex items-center gap-2">
              📍 Our Location
            </h3>
            <p className="text-gray-700 leading-relaxed">123 Beauty Boulevard<br />Skincare District, Rawalpindi<br />Punjab, Pakistan</p>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-xl">
            <h3 className="text-pink-500 text-xl font-bold mb-3 flex items-center gap-2">
              📞 Get In Touch
            </h3>
            <p className="text-gray-700 leading-relaxed">Phone: +92-300-1234567<br />Email: hello@skincarehaven.com<br />Support: Available 9 AM - 6 PM (Mon-Sat)</p>
          </div>

          <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-xl">
            <h3 className="text-pink-500 text-xl font-bold mb-3 flex items-center gap-2">
              💼 Join Our Team
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">Passionate about skincare? We're looking for enthusiastic team members to join our growing family.</p>
            <button className="bg-gradient-to-r from-pink-400 to-pink-500 text-white px-6 py-3 rounded-lg hover:from-pink-500 hover:to-pink-600 transition duration-300 shadow-md hover:shadow-lg">
              View Opportunities
            </button>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <NewsLetterBox />
    </div>
  )
}

export default Contact
