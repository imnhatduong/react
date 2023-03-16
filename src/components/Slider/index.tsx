// Libs
import React, { Fragment, useEffect, useState } from 'react'
import { Box, Flex, HStack } from '@chakra-ui/react'
import { StaticImageData } from 'next/image'

// Components
import SliderItem from '~/components/Slider/SliderItem'

type TSlide = {
  id: number
  image: StaticImageData
}

interface IProps {
  slides: TSlide[]
  timerChange: number
}

const Slider = ({ slides, timerChange }: IProps) => {
  const [currentSlide, setCurrentSlide] = useState(1)

  const setSlide = (slide: number) => {
    setCurrentSlide(slide)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      let nextSlide = currentSlide + 1

      if (nextSlide === slides.length) {
        nextSlide = 0
      }

      setCurrentSlide(nextSlide)
    }, timerChange)
    return () => clearInterval(interval)
  }, [currentSlide, slides.length, timerChange])

  const sliderStyle = {
    transition: 'all .5s',
    ml: `-${currentSlide * 100}%`,
  }

  return (
    <Flex flexDirection='column' w='full' alignItems='center' style={{ marginTop: 0 }}>
      <Flex w='full' pos='relative' overflow='hidden' borderRadius='5'>
        <Flex w='full' {...sliderStyle}>
          {slides.map((slide) => (
            <Fragment key={slide.id}>
              <SliderItem slide={slide} />
            </Fragment>
          ))}
        </Flex>
      </Flex>
      <HStack
        justifyContent={{ base: 'center', md: 'space-evenly', lg: 'space-evenly' }}
        w={{ base: 'full', md: '40%', lg: '40%' }}
        p={{ base: '5', md: '37px', lg: '37px' }}
      >
        {slides.map((slide, index) => (
          <Box
            key={slide.id}
            cursor='pointer'
            boxSize={{ base: '8px', md: '15px', lg: '15px' }}
            bg={currentSlide === index ? 'blackAlpha.800' : 'blackAlpha.500'}
            rounded='50%'
            display='inline-block'
            transition='background-color 0.6s ease'
            onClick={() => setSlide(index)}
          />
        ))}
      </HStack>
    </Flex>
  )
}

export default Slider
