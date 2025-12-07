import React from 'react'

const NewsLetterBox = () => {
  const onSubmitHandler = (event) => {
    event.preventDefault()
    // Handle subscription logic here
  }

  return (
    <section className="pt-5 pb-16 px-1 rounded-xl">
      <div className="max-w-xl mx-auto text-center bg-gradient-to-br from-pink-100 to-purple-100 backdrop-blur-md p-10 rounded-2xl shadow-lg border-2 border-pink-200">
        <h2 className="text-2xl sm:text-3xl font-bold text-pink-600 mb-3">
          🌸 Join Our Beauty Club
        </h2>
        <p className="text-sm sm:text-base text-gray-700 mb-8">
          Get exclusive skincare tips, new product launches & special discounts delivered to your inbox!
        </p>
        <form
          onSubmit={onSubmitHandler}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <input
            type="email"
            required
            placeholder="Enter your email address"
            className="w-full sm:flex-1 bg-white text-sm px-6 py-4 rounded-full border-2 border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition text-gray-700"
          />
          <button
            type="submit"
            className="bg-gradient-to-r from-pink-400 to-pink-600 hover:from-pink-500 hover:to-pink-700 text-white text-sm font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105"
          >
            SUBSCRIBE NOW
          </button>
        </form>
      </div>
    </section>
  )
}

export default NewsLetterBox
