import React from 'react'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
    const navigate = useNavigate()
    return (
        <div className="relative flex flex-col sm:flex-row items-center justify-between px-6 sm:px-12 py-16 bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 rounded-3xl shadow-2xl overflow-hidden">
            
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-pink-200 rounded-full blur-3xl opacity-30 -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-200 rounded-full blur-3xl opacity-20 -ml-40 -mb-40"></div>

            {/* Hero Left Side */}
            <div className="relative z-10 w-full sm:w-1/2 flex flex-col gap-6 animate-fade-in">
                <div className="flex items-center gap-3 text-pink-500 text-sm tracking-wide">
                    <div className="w-12 h-[3px] bg-gradient-to-r from-pink-400 to-pink-600 rounded-full" />
                    <p className="uppercase font-bold">✨ Glow Naturally</p>
                </div>

                <h1 className="text-5xl lg:text-7xl font-bold leading-tight bg-gradient-to-r from-pink-500 via-purple-500 to-pink-600 bg-clip-text text-transparent">
                    Radiant Skin
                    <br />
                    <span className="text-gray-800">Starts Here</span>
                </h1>

                <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-md">
                    Discover premium skincare products that nourish, protect, and reveal your natural glow. Science-backed formulas for every skin type.
                </p>

                <div className="flex items-center gap-4 mt-4">
                    <button onClick={()=>navigate('/collection')} className="px-8 py-4 bg-gradient-to-r from-pink-400 to-pink-600 hover:from-pink-500 hover:to-pink-700 text-white font-bold text-sm rounded-full transition duration-300 shadow-lg hover:shadow-xl hover:scale-105">
                        Shop Collection
                    </button>
                    <div className="w-12 h-[3px] bg-gradient-to-r from-pink-400 to-pink-600 rounded-full" />
                </div>
            </div>

            {/* Hero Right Side */}
            <div className="relative z-10 w-full sm:w-1/2 mt-10 sm:mt-0 animate-fade-in-up">
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-pink-300 to-purple-300 rounded-3xl blur-2xl opacity-40"></div>
                    <img
                        src="https://images.pexels.com/photos/3018845/pexels-photo-3018845.jpeg?auto=compress&cs=tinysrgb&w=800"
                        alt="Premium Skincare Products"
                        className="relative w-full max-h-[500px] object-cover rounded-3xl shadow-2xl"
                    />
                </div>
            </div>
        </div>
    )
}

export default Hero
