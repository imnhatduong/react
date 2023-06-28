// Libs
import type { FunctionComponent } from 'react'
import React, { memo } from 'react'
import { Box } from '@chakra-ui/react'
import type { StaticImageData } from 'next/image'

// Components
import Image from '@components/Common/Image'

type TSlide = {
  id: string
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

const ImageSlider: FunctionComponent<IProps> = memo(({ slide, height = '150px' }: IProps) => (
  <Box boxSize='full' flex='none'>
    <Image alt={slide.imageAlt} src={slide.image} height={height} variant='primary' />
  </Box>
))

ImageSlider.displayName = 'ImageSlider'

export default ImageSlider
