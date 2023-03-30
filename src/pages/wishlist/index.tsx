import { Flex, Heading, Stack } from '@chakra-ui/react'
import React from 'react'
import WishListProduct from '~/components/Product/WishListProduct/WishListProduct'

const WishList = () => (
  <Flex w='full' flexDir='column' p={['30px 20px', '50px 100px']}>
    <Stack flexDir='row' justifyContent='flex-start' alignItems='center' pb={['20px', '50px']}>
      <Heading variant={['extraBoldMD', 'extraBoldXL']}>Wishlist</Heading>
    </Stack>

    <WishListProduct />
  </Flex>
)

export default WishList
