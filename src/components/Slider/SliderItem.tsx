// Libs
import React, { FunctionComponent, memo } from 'react'
import Image from 'next/legacy/image'
import { Box } from '@chakra-ui/react'
import { StaticImageData } from 'next/image'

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
  slide: TSlide
  height: string | string[]
}

const SliderItem: FunctionComponent<IProps> = memo(({ slide, height = '150px' }: IProps) => (
  <Box boxSize='full' flex='none'>
    <Box w='full' position='relative' height={height}>
      <Image alt={slide.imageAlt} src={slide.image} sizes='100vw' layout='fill' priority />
    </Box>
  </Box>
))

SliderItem.displayName = 'SliderItem'

export default SliderItem
