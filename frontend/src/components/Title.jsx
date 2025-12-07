import React from 'react'

const Title = ({ text1, text2 }) => {
  return (
    <div className="inline-flex flex-col items-center gap-2 mb-6">
      <h2 className="text-2xl md:text-3xl font-semibold tracking-wide">
        <span className="text-gray-800">{text1}</span>{' '}
        <span className="bg-gradient-to-r from-pink-400 to-pink-600 bg-clip-text text-transparent">{text2}</span>
      </h2>
      <div className="w-16 h-[3px] bg-gradient-to-r from-pink-400 to-pink-600 rounded-full"></div>
    </div>
  )
}

export default Title
