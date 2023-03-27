import { Flex, Grid, GridItem } from '@chakra-ui/react'
import { GetStaticProps } from 'next'
import { StaticImageData } from 'next/legacy/image'
import React, { useCallback, useState } from 'react'
import FilterControl from '~/components/Product/FilterControl'
import FilterProduct from '~/components/Product/FilterProduct'
import ListProducts from '~/components/Product/ListProducts'
import { PRODUCTS } from '~/data/products'

interface IProps {
  allProducts: {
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
  }[]
}

const Product = ({ allProducts }: IProps) => {
  const [openFilter, setOpenFilter] = useState(false)

  const handleOpenFilter = useCallback(() => {
    setOpenFilter(!openFilter)
  }, [openFilter])

  return (
    <Flex w='full' flexDir='column' p={['30px 20px', '50px 100px', '50px 100px']}>
      <FilterControl onHandleOpenFilter={handleOpenFilter} />
      <Grid
        h='100vh'
        templateRows={['1fr', '2fr']}
        templateColumns={['repeat(4, 1fr)']}
        gap={[0, '20px', '20px']}
        position={['relative', 'unset', 'unset']}
      >
        <GridItem
          display={[
            `${openFilter ? 'grid' : 'none'}`,
            `${openFilter ? 'grid' : 'none'}`,
            'grid',
            'grid',
          ]}
          bgColor='white'
          rowSpan={1}
          colSpan={[4, 1, 1]}
          pr={[0, '50px', '50px']}
          zIndex='3'
          position={['absolute', 'unset', 'unset']}
          w='full'
          height='100vh'
        >
          <FilterProduct />
        </GridItem>
        <GridItem rowSpan={1} colSpan={[4, 3, 3]}>
          <ListProducts items={allProducts} />
        </GridItem>
      </Grid>
    </Flex>
  )
}

export default Product

export const getStaticProps: GetStaticProps = async () => {
  const allProducts = PRODUCTS
  return { props: { allProducts } }
}
