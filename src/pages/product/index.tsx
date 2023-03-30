// Libs
import { Flex, Grid, GridItem } from '@chakra-ui/react'
import { InferGetStaticPropsType } from 'next'
import React, { useCallback, useState } from 'react'

// Components
import FilterControl from '~/components/Product/FilterControl'
import FilterProduct from '~/components/Product/FilterProduct'
import ListProducts from '~/components/Product/ListProducts'

// Api
import { getAllProducts } from '~/api/products'

// Types
import { TProducts } from '~/types/product'
import MainLayout from '~/Layouts/MainLayout'

type StaticProps = {
  props: {
    products: TProducts
  }
}

export const getStaticProps = async (): Promise<StaticProps> => {
  const products = await getAllProducts()

  return {
    props: {
      products,
    },
  }
}

const ProductPage = ({ products }: InferGetStaticPropsType<typeof getStaticProps>): JSX.Element => {
  const [openFilter, setOpenFilter] = useState(false)

  const handleOpenFilter = useCallback(() => {
    setOpenFilter(!openFilter)
  }, [openFilter])

  return (
    <MainLayout
      title='Shop Bag | Products'
      description='You can find everything about furniture product here'
    >
      <Flex
        w='full'
        flexDir='column'
        p={['30px 20px', '50px 100px']}
        position={['relative', 'unset']}
      >
        <FilterControl onHandleOpenFilter={handleOpenFilter} />
        <Grid
          h='100vh'
          templateRows={['1fr', '2fr']}
          templateColumns={['repeat(4, 1fr)']}
          gap={[0, '20px', '20px']}
          // position={['relative', 'unset']}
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
            position={['absolute', 'unset']}
            w='full'
            height='100vh'
          >
            <FilterProduct />
          </GridItem>
          <GridItem rowSpan={1} colSpan={[4, 3, 3]}>
            <ListProducts products={products} />
          </GridItem>
        </Grid>
      </Flex>
    </MainLayout>
  )
}

export default ProductPage
