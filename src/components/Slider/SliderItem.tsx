// Libs
import React, { FunctionComponent, memo } from 'react'
import { Box } from '@chakra-ui/react'
import { StaticImageData } from 'next/image'
import Image from '../Common/Image'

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
    <Image alt={slide.imageAlt} src={slide.image} height={height} variant='radius' />
  </Box>
))

SliderItem.displayName = 'SliderItem'

export default SliderItem
