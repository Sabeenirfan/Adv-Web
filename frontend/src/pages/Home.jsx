import React from 'react'
import Hero from '../components/Hero'
import LatestCollection from '../components/LatestCollection'
import BestSeller from '../components/BestSeller'
import OurPolicy from '../components/OurPolicy'
import NewsLetterBox from '../components/NewsLetterBox'

const Home = () => {
  return (
    <div className="pt-28">
      {/* Top Hero Section */}
      <section className="mb-20">
        <Hero />
      </section>

      {/* Latest Collection Section */}
      <section className="mb-20">
        <LatestCollection />
      </section>

      {/* Best Seller Section */}
      <section className="mb-20">
        <BestSeller />
      </section>

      {/* Policy Section */}
      <section className="mb-20">
        <OurPolicy />
      </section>

      {/* Newsletter Section */}
      <section className="mb-10">
        <NewsLetterBox />
      </section>
    </div>
  )
}

export default Home
