// Libs
import React, { FunctionComponent, memo } from 'react'
import Image from 'next/legacy/image'
import { Box } from '@chakra-ui/react'

// Types
import { TSlide } from '~/types/data'

interface IProps {
  slide: TSlide
}

const SliderItem: FunctionComponent<IProps> = memo(({ slide }: IProps) => (
  <Box key={`slide-${slide.id}`} boxSize='full' flex='none'>
    <Image
      alt='Pictures of slide'
      src={slide.image}
      sizes='100vw'
      width='320'
      height='200'
      layout='responsive'
      priority
    />
  </Box>
))

SliderItem.displayName = 'SliderItem'

export default SliderItem
