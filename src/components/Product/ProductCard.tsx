// Libs
import React, { Fragment } from 'react'
import {
  Box,
  Card as ChakraCard,
  CardBody,
  CardHeader,
  Flex,
  Heading,
  IconButton,
  Text,
} from '@chakra-ui/react'
import Image, { StaticImageData } from 'next/legacy/image'

// Components
import HeartIcon from '~/components/Icons/HeartIcon'
import StarIcon from '~/components/Icons/StarIcon'

type TProduct = {
  id: number
  name: string
  images: {
    image: StaticImageData
    imageTop?: StaticImageData
    imageLeft?: StaticImageData
    imageBottom?: StaticImageData
    imageRight?: StaticImageData
  }
  imageAlt: string
  description: string
  details: string[]
  color: string
  price: number
  salePercent: number
  sellCount: number
  rating: number
}

interface IProps {
  item: TProduct
  variant?: 'small' | 'medium' | 'large'
}

const RATING = 5

const ProductCard = ({ item, variant }: IProps) => {
  // valid sales percent
  const validSalesPercent = item.salePercent > 0 && item.salePercent <= 100

  // calculator price
  const salePrice = item.price - (item.price * item.salePercent) / 100

  return (
    <ChakraCard boxShadow='none'>
      <CardHeader p={0} flexDir='row'>
        <Box
          position='absolute'
          zIndex='2'
          w='full'
          display='flex'
          justifyContent='end'
          p={['10px 15px', '15px 15px', '15px 15px']}
        >
          <IconButton
            aria-label='wishlist-button'
            borderRadius='50px'
            minW='30px'
            w='30px'
            height='30px'
          >
            <HeartIcon
              width={['30px', '40px', '40px']}
              height={['30px', '40px', '40px']}
              viewBox='0 0 30 30'
              fill='#C0C0CD'
              stroke='#C0C0CD'
            />
          </IconButton>
        </Box>
        <Box
          overflow='hidden'
          borderRadius='5px'
          w='full'
          height={['150', '300', '300']}
          position='relative'
          zIndex='1'
        >
          <Image alt={item.imageAlt} src={item.images.image} sizes='100vw' layout='fill' priority />
        </Box>
      </CardHeader>
      <CardBody p={['10px 0 5px 0', '15px 0 10px 0', '15px 0 10px 0']}>
        <Box>
          <Heading as='h4' fontSize={['sm', '2lg', '2lg']} fontWeight='bold'>
            {item.name}
          </Heading>
          <Box display='flex' pt={['5px', '10px', '10px']} alignItems='center'>
            {Array(RATING)
              .fill('')
              .map((_, index) => (
                // eslint-disable-next-line react/no-array-index-key
                <Fragment key={index}>
                  <StarIcon
                    width={['15px', '18px', '18px']}
                    height={['15px', '18px', '18px']}
                    viewBox='0 0 15 15'
                    fill={index < item.rating ? '#F9BB1D' : 'gray.300'}
                    style={{ marginRight: '1px' }}
                  />
                </Fragment>
              ))}
            <Text ml='2' color='gray.600' textStyle='small' fontWeight='light'>
              ({item.sellCount} Sell)
            </Text>
          </Box>
          <Flex flexDir='row' alignItems='center' textStyle={variant || 'large'} w='full'>
            <Text fontWeight='extraBold' mr='10px' noOfLines={1}>
              ${salePrice}
            </Text>
            {validSalesPercent && (
              <>
                <Text as='del' mr='3px' noOfLines={1}>
                  ${item.price}
                </Text>
                <Text color='red' noOfLines={1}>
                  -{item.salePercent}%
                </Text>
              </>
            )}
          </Flex>
        </Box>
      </CardBody>
    </ChakraCard>
  )
}

export default ProductCard
