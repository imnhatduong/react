// Libs
import React, { Fragment, useState } from 'react'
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
import { StaticImageData } from 'next/legacy/image'
import NextLink from 'next/link'

// Components
import HeartIcon from '~/components/Icons/HeartIcon'
import StarIcon from '~/components/Icons/StarIcon'
import Image from '../Common/Image'

type TProduct = {
  id: number
  name: string
  images: {
    image: StaticImageData
    listImage?: StaticImageData[]
  }
  imageAlt: string
  description: string
  details: {
    id: number
    content: string
  }[]
  color: string
  price: number
  discount: number
  sellCount: number
  rating: number
}

interface IProps {
  item: TProduct
  variant?: 'small' | 'medium' | 'large'
  height?: string | string[]
}

const RATING = 5

const ProductCard = ({ item, variant = 'large', height = ['150', '300', '300'] }: IProps) => {
  const [wishList, setWishList] = useState(false)

  // valid sales percent
  const validDiscount = item.discount > 0 && item.discount <= 100

  // calculator price
  const salePrice = item.price - (item.price * item.discount) / 100

  const handleWishList = () => {
    setWishList(!wishList)
  }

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
            onClick={handleWishList}
          >
            <HeartIcon
              width={['30px', '40px', '40px']}
              height={['30px', '40px', '40px']}
              viewBox='0 0 30 30'
              fill={wishList ? 'red' : '#C0C0CD'}
              stroke={wishList ? 'red' : '#C0C0CD'}
            />
          </IconButton>
        </Box>
        <NextLink href={`product/${item.id}`} passHref>
          <Image alt={item.imageAlt} src={item.images.image} height={height} variant='radius' />
        </NextLink>
      </CardHeader>
      <CardBody p={['10px 0 5px 0', '15px 0 10px 0', '15px 0 10px 0']}>
        <Box>
          <NextLink href={`product/${item.id}`} passHref>
            <Heading variant={['sm', `${variant}`]}>{item.name}</Heading>
          </NextLink>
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
            <Text ml='2' size={['14', `${variant === 'medium' ? 14 : 16}`]} variant='grayScheme'>
              ({item.sellCount} Sell)
            </Text>
          </Box>
          <Flex flexDir='row' alignItems='center' w='full' gap={['5px', '10px']}>
            <Text
              mr='10px'
              noOfLines={1}
              size={[`${variant === 'medium' ? 16 : 18}`, `${variant === 'medium' ? 22 : 25}`]}
              variant='large'
            >
              ${salePrice}
            </Text>
            {validDiscount && (
              <>
                <Text
                  as='del'
                  mr='3px'
                  noOfLines={1}
                  size={[`${variant === 'medium' ? 16 : 18}`, `${variant === 'medium' ? 15 : 25}`]}
                  variant='grayScheme'
                >
                  ${item.price}
                </Text>
                <Text
                  variant='redScheme'
                  noOfLines={1}
                  size={[`${variant === 'medium' ? 16 : 18}`, `${variant === 'medium' ? 15 : 25}`]}
                >
                  -{item.discount}%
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
