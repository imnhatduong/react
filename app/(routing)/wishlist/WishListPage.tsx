'use client'

import { Flex, Heading, Stack } from '@chakra-ui/react'
import LoadingIndicator from '@components/Common/LoadingIndicator'
import dynamic from 'next/dynamic'
import React from 'react'

const WishListProducts = dynamic(
  () => import('@components/Product/WishListProducts/WishListProducts'),
  {
    loading: () => <LoadingIndicator size='lg' />,
  },
)

const WishListPage = () => (
  <Flex w='full' flexDir='column' p={['30px 20px', '50px 100px']}>
    <Stack flexDir='row' justifyContent='flex-start' alignItems='center' pb={['20px', '50px']}>
      <Heading variant={['extraBoldMD', 'extraBoldXL']} lineHeight='inherit'>
        Wishlist
      </Heading>
    </Stack>

    <WishListProducts />
  </Flex>
)

export default WishListPage
