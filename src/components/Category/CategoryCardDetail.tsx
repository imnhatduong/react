// Libs
import React, { memo } from 'react'
import { StaticImageData } from 'next/legacy/image'
import NextLink from 'next/link'
import { Button, Text } from '@chakra-ui/react'

// Components
import ContainerCategoryCard from '~/components/Category/ContainerCategoryCard'
import ArrowForwardIcon from '~/components/Icons/ArrowForwardIcon'

interface IProps {
  srcImage: StaticImageData
  imageAlt: string
  name: string
  pathLink: string
}

const CategoryCardDetail = memo(({ srcImage, imageAlt, name, pathLink }: IProps) => (
  <ContainerCategoryCard
    sxContainer={{
      w: 'full',
    }}
    sxWrapperImage={{
      w: 'full',
      height: ['200', '500', '500'],
      overflow: 'hidden',
      borderRadius: '5px',
    }}
    srcImage={srcImage}
    imageAlt={imageAlt}
    sxWrapperChildren={{
      justifyContent: 'flex-start',
      alignItems: 'flex-end',
      backgroundColor: 'rgba(0, 0, 0, 0.4)',
      color: 'white',
      p: ['20px 15px', '50px 40px', '50px 40px'],
    }}
  >
    <NextLink href={pathLink} passHref>
      <Text fontSize={['2sm', 'xl', 'xl']} fontWeight='extraBold' pb={['10px', '30px', '30px']}>
        {name}
      </Text>
      <Button
        rightIcon={<ArrowForwardIcon width='14px' height='10px' viewBox='0 0 14 10' fill='white' />}
        p={0}
        height='min-content'
        colorScheme='white'
        variant='ghost'
        fontSize={['xs', 'md', 'md']}
        fontWeight='regular'
      >
        Shop Now
      </Button>
    </NextLink>
  </ContainerCategoryCard>
))

CategoryCardDetail.displayName = 'CategoryCardDetail'

export default CategoryCardDetail
