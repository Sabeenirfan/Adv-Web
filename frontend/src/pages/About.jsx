import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const About = () => {
  return (
    <div className="px-6 py-6 md:px-12 mt-24 mb-6">
      
      {/* ABOUT TITLE */}
      <div className="text-center mb-10">
        <Title text1="ABOUT" text2="US" />
      </div>

      {/* IMAGE + DESCRIPTION */}
      <div className="flex flex-col md:flex-row gap-12 mb-16 items-center bg-white/60 backdrop-blur-sm p-8 rounded-2xl shadow-lg">
        <img
          className="w-full md:max-w-[500px] rounded-2xl shadow-md hover:shadow-pink-200 transition duration-300"
          src="https://images.pexels.com/photos/3762879/pexels-photo-3762879.jpeg?auto=compress&cs=tinysrgb&w=800"
          alt="Skincare Products"
        />
        <div className="md:w-2/3 space-y-6 text-gray-700 text-base leading-relaxed">
          <p>
            Welcome to our skincare sanctuary, where beauty meets science. We believe that healthy, radiant skin is the foundation of confidence. Our carefully curated collection features premium skincare products designed to nourish, protect, and transform your skin.
          </p>
          <p>
            From hydrating serums to powerful treatments, each product is selected with your skin's health in mind. We partner with trusted brands that prioritize clean ingredients, proven results, and sustainable practices. Your journey to glowing skin starts here.
          </p>
          <div>
            <h3 className="text-pink-500 font-semibold text-lg mb-2">Our Mission</h3>
            <p>
              To empower everyone with access to high-quality skincare that delivers real results. We're committed to education, transparency, and helping you build a routine that works for your unique skin needs. Because beautiful skin is healthy skin.
            </p>
          </div>
        </div>
      </div>

      {/* WHY CHOOSE US */}
      <div className="text-center mb-12">
        <Title text1="WHY" text2="CHOOSE US" />
      </div>

      {/* FEATURES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {[
          {
            title: '🌟 Premium Quality',
            desc: 'Only the finest skincare products from trusted brands. Each item is carefully tested and verified for safety, efficacy, and ingredient quality.'
          },
          {
            title: '🚚 Fast & Secure Delivery',
            desc: 'Your skincare delivered safely to your door. We ensure proper packaging to maintain product integrity and freshness during transit.'
          },
          {
            title: '💖 Expert Support',
            desc: 'Our skincare specialists are here to help you choose the right products for your skin type and concerns. Get personalized recommendations anytime.'
          }
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-md hover:shadow-lg hover:shadow-pink-200/50 transition duration-300 border border-pink-50"
          >
            <h4 className="text-pink-500 font-bold text-lg mb-3">{item.title}</h4>
            <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* NEWSLETTER */}
      <NewsLetterBox />
    </div>
  )
}

export default About
