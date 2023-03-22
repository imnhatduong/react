// Libs
import React, { Fragment, useEffect, useState } from 'react'
import { Box, Flex, HStack, SystemStyleObject } from '@chakra-ui/react'
import { StaticImageData } from 'next/image'

// Components
import SliderItem from '~/components/Slider/SliderItem'
import SliderItemContent from './SliderItemContent'

type TSlide = {
  id: number
  image: StaticImageData
  imageAlt: string
  content: {
    title: string
    description: string
  }
}

interface IProps {
  slides: TSlide[]
  timerChange: number
  heightSlider: string | string[]
  type?: 'IMAGE' | 'CONTENT' | 'ALL'
  colorControl?: string
  sxWrapperControl?: SystemStyleObject
  sxControl?: SystemStyleObject
  sxContent?: SystemStyleObject
  pathLink?: string
  nameLink?: string
}

const Slider = ({
  slides,
  timerChange,
  heightSlider,
  sxControl,
  sxWrapperControl,
  colorControl,
  type = 'IMAGE',
  sxContent,
  pathLink,
  nameLink,
}: IProps) => {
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
          {type === 'IMAGE' &&
            slides.map((slide) => (
              <Fragment key={slide.id}>
                <SliderItem slide={slide} height={heightSlider} />
              </Fragment>
            ))}
          {type === 'CONTENT' &&
            slides.map((slide) => (
              <Fragment key={slide.id}>
                <SliderItemContent
                  slide={slide}
                  height={heightSlider}
                  pathLink={pathLink}
                  sxContent={sxContent}
                  nameLink={nameLink}
                />
              </Fragment>
            ))}
          {type === 'ALL' &&
            slides.map((slide) => (
              <Fragment key={slide.id}>
                <SliderItem slide={slide} height={heightSlider} />
                <SliderItemContent slide={slide} height={heightSlider} />
              </Fragment>
            ))}
        </Flex>
      </Flex>
      <HStack
        justifyContent={['center', 'space-evenly', 'space-evenly']}
        w={['full', '40%', '40%']}
        p={['5', '37px', '37px']}
        sx={sxWrapperControl}
      >
        {slides.map((slide, index) => (
          <Box
            key={slide.id}
            cursor='pointer'
            bg={currentSlide === index ? colorControl || 'black' : 'gray.400'}
            rounded='50%'
            display='inline-block'
            transition='background-color 0.6s ease'
            onClick={() => setSlide(index)}
            sx={sxControl}
          />
        ))}
      </HStack>
    </Flex>
  )
}

export default Slider
