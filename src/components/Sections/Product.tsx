// Libs
import React, { Fragment } from 'react'
import { Flex, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react'
import NextLink from 'next/link'

// Components
import ProductCard from '~/components/Product/ProductCard'

// Data
import { PRODUCTS } from '~/data/products'

const Product = () => (
  <Flex w='full' flexDir='column' p={['25px 20px', '50px 100px', '50px 100px']}>
    <Stack
      flexDir='row'
      justifyContent='space-between'
      alignItems='center'
      mb={['20px', '50px', '50px']}
    >
      <Heading as='h3' variant='large' fontWeight='extraBold'>
        Product
      </Heading>
      <NextLink href='/' passHref>
        <Text fontSize={['2xs', 'md', 'md']} fontWeight='regular'>
          See All
        </Text>
      </NextLink>
    </Stack>
    <SimpleGrid columns={[2, 4, 4]} spacingY={['20px', '50px', '50px']} spacingX='20px'>
      {PRODUCTS.map((item) => (
        <Fragment key={item.id}>
          <ProductCard item={item} variant='medium' />
        </Fragment>
      ))}
    </SimpleGrid>
  </Flex>
)

export default Product
