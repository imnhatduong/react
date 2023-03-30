import { SimpleGrid } from '@chakra-ui/react'
import React, { Fragment } from 'react'

// Data
import { PRODUCTS } from '~/data/products'
import ProductCard from '../ProductCard'

const WishListProduct = () => (
  <SimpleGrid columns={[2, 4, 4]} spacingY={['20px', '50px']} spacingX={['15px', '20px']}>
    {PRODUCTS.map((item) => (
      <Fragment key={item.id}>
        <ProductCard item={item} variant='medium' />
      </Fragment>
    ))}
  </SimpleGrid>
)

export default WishListProduct
