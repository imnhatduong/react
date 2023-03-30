import { Box, Flex, Heading, SkeletonCircle, SkeletonText, Stack, VStack } from '@chakra-ui/react'
import { GetStaticPaths, GetStaticProps } from 'next'
import { StaticImageData } from 'next/legacy/image'
import React, { useCallback, useState } from 'react'
import SelectOptionContent from '~/components/Product/ProductDetail/SelectOptionContent'
import ControlGroup from '~/components/Product/ProductDetail/ControlGroup'
import ProductDescription from '~/components/Product/ProductDetail/ProductDescription'
import ProductImage from '~/components/Product/ProductDetail/ProductImage'
import ProductMainContent from '~/components/Product/ProductDetail/ProductMainContent'
import ProductQuantity from '~/components/Product/ProductDetail/ProductQuantity'
import { PRODUCTS } from '~/data/products'
import MainLayout from '~/Layouts/MainLayout'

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

type Props = {
  item?: TProduct
}

const ProductDetail = ({ item }: Props) => {
  const [quantity, setQuantity] = useState(1)

  const handleSumQuantity = useCallback(() => {
    setQuantity(quantity + 1)
  }, [quantity])

  const handleSubQuantity = useCallback(() => {
    if (quantity > 1) setQuantity(quantity - 1)
  }, [quantity])

  if (!item) {
    return (
      <Box w='full' padding='6' boxShadow='lg' bg='white'>
        <SkeletonCircle size='10' />
        <SkeletonText mt='4' noOfLines={4} spacing='4' skeletonHeight='2' />
      </Box>
    )
  }

  return (
    <MainLayout title='Shop Bag | Product Details' description='You can see product details here'>
      <Flex w='full' flexDir='column' p={[0, '50px 100px', '50px 100px']}>
        <Stack
          flexDir='row'
          justifyContent='flex-start'
          alignItems='center'
          pb={['30px', '50px', '50px']}
        >
          <Heading variant={['extraBoldMD', 'extraBoldXL']}>Product Detail</Heading>
        </Stack>
        <Flex w='full' flexDir={['column', 'row', 'row']}>
          <ProductImage
            altImage={item.imageAlt}
            image={item.images.image}
            listImage={item.images.listImage}
          />
          <VStack
            w={['full', '50%', '50%']}
            p={['10px 20px', '10px 50px', '10px 50px']}
            height='max-content'
          >
            <Heading size={['sm', 'xl']} fontWeight='Bold' w='full'>
              {item.name}
            </Heading>

            <ProductMainContent
              price={item.price}
              discount={item.discount}
              sellCount={item.sellCount}
              rating={item.rating}
            />

            <Box style={{ margin: 0 }} w='full' pt='15px'>
              <SelectOptionContent color={item.color} />
            </Box>

            <Box style={{ margin: 0 }} w='full' pt={['15px', '25px']}>
              <ProductQuantity
                quantity={quantity}
                onHandleSubQuantity={handleSubQuantity}
                onHandleSumQuantity={handleSumQuantity}
              />
            </Box>
          </VStack>
        </Flex>
        <Flex
          w='full'
          flexDir={['column', 'column-reverse', 'column-reverse']}
          px={['20px', 0, 0]}
          pb={['30px', 0, 0]}
          alignItems='flex-end'
        >
          <ProductDescription description={item.description} listDetail={item.details} />

          <ControlGroup />
        </Flex>
      </Flex>
    </MainLayout>
  )
}

export default ProductDetail

export const getStaticPaths: GetStaticPaths = async () => {
  // Get the paths want to pre-render based on product
  const paths = PRODUCTS.map((item) => ({
    params: { id: item.id.toString() },
  }))

  // We'll pre-render only these paths at build time.
  // { fallback: false } means other routes should 404.
  return { paths, fallback: false }
}

// This function gets called at build time on server-side.
export const getStaticProps: GetStaticProps = async ({ params }) => {
  const id = params?.id
  const item = PRODUCTS.find((product) => product.id === Number(id))
  // By returning { props: item }, the StaticPropsDetail component
  // will receive `item` as a prop at build time
  return { props: { item } }
}
