import dynamic from 'next/dynamic'
import React from 'react'

// Components
const Hero = dynamic(() => import('@components/Sections/Hero'))
const BestSellingProduct = dynamic(() => import('@components/Sections/BestSellerProducts'))

const Home = () => {
  return (
    <>
      <Hero />
      <BestSellingProduct />
    </>
  )
}

export default Home
