import React from 'react'
import { assets } from '../assets/assets'

const OurPolicy = () => {
  const policies = [
    {
      icon: assets.exchange_icon,
      title: "🌿 Clean Ingredients",
      description: "Only the finest natural and science-backed ingredients in every product.",
    },
    {
      icon: assets.quality_icon,
      title: "💝 100% Authentic",
      description: "Guaranteed genuine products from trusted brands. Quality you can trust.",
    },
    {
      icon: assets.support_img,
      title: "✨ Expert Advice",
      description: "Free skincare consultation and personalized recommendations.",
    },
  ]

  return (
    <section className="pt-14 pb-5 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-8">
        {policies.map((policy, index) => (
          <div
            key={index}
            className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 text-center shadow-md hover:shadow-xl hover:shadow-pink-200/50 hover:-translate-y-2 transition duration-300 w-full sm:w-1/3 border border-pink-100"
          >
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-pink-100 to-purple-100 rounded-full flex items-center justify-center">
              <img
                src={policy.icon}
                className="w-8 h-8 opacity-70"
                alt={policy.title}
              />
            </div>
            <h3 className="text-lg font-bold mb-2 text-pink-600">{policy.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{policy.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default OurPolicy
