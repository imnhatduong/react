import dynamic from 'next/dynamic'
import React from 'react'

// Components
const Hero = dynamic(() => import('@components/Sections/Hero'))

const Home = () => {
  return <Hero />
}

export default Home
