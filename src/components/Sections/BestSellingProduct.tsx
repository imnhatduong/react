// Libs
import React, { Fragment } from 'react'
import { Flex, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react'
import NextLink from 'next/link'

// Components
import ProductCard from '~/components/Product/ProductCard'

// Images
import SOFA_GREY from '~public/images/bg-hero.png'
import SOFA_GREEN from '~public/images/sofa-green.jpg'
import CHAIR_YELLOW from '~public/images/chair-yellow.jpg'

const CARD = [
  {
    id: 1,
    name: 'Green Slepper Sofa',
    images: {
      image: SOFA_GREEN,
      imageTop: SOFA_GREEN,
      imageLeft: SOFA_GREEN,
      imageBottom: SOFA_GREEN,
      imageRight: SOFA_GREEN,
    },
    imageAlt: 'Picture of Full set Grey Sofa With Pillows',
    description: 'Modern home in city center in the heart of historic Los Angele',
    details: ['High Quality Leathers', 'High Quality Paints', 'High Quality Woods', 'Cheaps Price'],
    color: 'green',
    price: 120,
    salePercent: 0,
    sellCount: 400,
    rating: 5,
  },
  {
    id: 2,
    name: 'Yellow Chair X Banana Kitty',
    images: {
      image: CHAIR_YELLOW,
      imageTop: CHAIR_YELLOW,
      imageLeft: CHAIR_YELLOW,
      imageBottom: CHAIR_YELLOW,
      imageRight: CHAIR_YELLOW,
    },
    imageAlt: 'Picture of Full set Grey Sofa With Pillow',
    description: 'Modern home in city center in the heart of historic Los Angeles',
    details: ['High Quality Leather', 'High Quality Paint', 'High Quality Wood', 'Cheap Price'],
    color: 'yellow',
    price: 699,
    salePercent: 41,
    sellCount: 400,
    rating: 5,
  },
  {
    id: 3,
    name: 'Fullset Grey Sofa With Pillow',
    images: {
      image: SOFA_GREY,
      imageTop: SOFA_GREY,
      imageLeft: SOFA_GREY,
      imageBottom: SOFA_GREY,
      imageRight: SOFA_GREY,
    },
    imageAlt: 'Picture of Full set Grey Sofa With Pillow',
    description: 'Modern home in city center in the heart of historic Los Angeles',
    details: ['High Quality Leather', 'High Quality Paint', 'High Quality Wood', 'Cheap Price'],
    color: 'grey',
    price: 820,
    salePercent: 3,
    sellCount: 400,
    rating: 5,
  },
]

const BestSellingProduct = () => (
  <Flex w='full' flexDir='column' p={['30px 20px', '50px 100px', '50px 100px']}>
    <Stack
      flexDir='row'
      justifyContent='space-between'
      alignItems='center'
      mb={['20px', '50px', '50px']}
    >
      <Heading as='h3' fontSize={['22px', '40px', '40px']} fontWeight='800'>
        Best Seller
      </Heading>
      <NextLink href='/' passHref>
        <Text fontSize={['14px', '20px', '20px']} fontWeight='600'>
          See All
        </Text>
      </NextLink>
    </Stack>
    <SimpleGrid columns={[1, 3, 3]} spacingY='20px' spacingX='20px'>
      {CARD.map((card) => (
        <Fragment key={card.id}>
          <ProductCard item={card} />
        </Fragment>
      ))}
    </SimpleGrid>
  </Flex>
)

export default BestSellingProduct
