'use client'

import { Flex, Heading, Stack } from '@chakra-ui/react'
import React from 'react'
import WishListProducts from '@components/Product/WishListProducts/WishListProducts'

const WishListPage = () => (
  <Flex w='full' flexDir='column' p={['30px 20px', '50px 100px']}>
    <Stack flexDir='row' justifyContent='flex-start' alignItems='center' pb={['20px', '50px']}>
      <Heading variant={['extraBoldMD', 'extraBoldXL']}>Wishlist</Heading>
    </Stack>

    <WishListProducts />
  </Flex>
)

export default WishListPage
