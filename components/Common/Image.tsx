import { Box } from '@chakra-ui/react'
import React from 'react'
import type { StaticImageData } from 'next/legacy/image'
import NextImage from 'next/legacy/image'

interface IProps {
  width?: string | string[]
  height?: string | string[]
  alt: string
  src: StaticImageData
  variant?: 'radius' | 'border'
}

const Image = ({ width = 'full', height = '100%', alt, src, variant }: IProps) => (
  <Box
    w={width}
    height={height}
    position='relative'
    overflow={variant === 'radius' ? 'hidden' : 'none'}
    borderRadius={variant === 'radius' ? '5px' : 'none'}
    border={variant === 'border' ? 'solid 1px black' : 'none'}
  >
    <NextImage
      alt={alt}
      src={src}
      sizes='100vw'
      layout='fill'
      objectFit='cover'
      priority
      lazyBoundary='e'
    />
  </Box>
)

export default Image
