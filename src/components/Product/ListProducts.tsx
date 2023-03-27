import React, { Fragment, memo } from 'react'
import { SimpleGrid } from '@chakra-ui/react'
import { StaticImageData } from 'next/legacy/image'

import ProductCard from './ProductCard'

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
  items: TProduct[]
}

const ListProducts = memo(({ items }: IProps) => (
  <SimpleGrid columns={[2, 3, 3]} spacingY={['20px', '50px']} spacingX='20px'>
    {items.map((item) => (
      <Fragment key={item.id}>
        <ProductCard item={item} variant='medium' height={['150', '259']} />
      </Fragment>
    ))}
  </SimpleGrid>
))

ListProducts.displayName = 'ListProducts'

export default ListProducts
