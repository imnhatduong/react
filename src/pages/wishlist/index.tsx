import { Flex, Heading, Stack } from '@chakra-ui/react'
import React from 'react'
import WishListProduct from '~/components/Product/WishListProduct/WishListProduct'
import MainLayout from '~/Layouts/MainLayout'

const WishList = () => (
  <MainLayout title='Shop Bag | Products Wishlist' description='You can see wishlist product here'>
    <Flex w='full' flexDir='column' p={['30px 20px', '50px 100px']}>
      <Stack flexDir='row' justifyContent='flex-start' alignItems='center' pb={['20px', '50px']}>
        <Heading variant={['extraBoldMD', 'extraBoldXL']}>Wishlist</Heading>
      </Stack>

      <WishListProduct />
    </Flex>
  </MainLayout>
)

export default WishList
