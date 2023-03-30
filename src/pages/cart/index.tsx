// Libs
import { Flex, Heading, Stack } from '@chakra-ui/react'
import React from 'react'

// Components
import Cart from '~/components/Cart/Cart'
import MainLayout from '~/Layouts/MainLayout'

const ShoppingCartPage = () => (
  <MainLayout title='Shop Bag | Cart' description='Your shopping cart here'>
    <Flex w='full' flexDir='column' p={['30px 20px', '50px 100px']}>
      <Stack flexDir='row' justifyContent='flex-start' alignItems='center' pb={[0, '50px', '50px']}>
        <Heading variant={['extraBoldMD', 'extraBoldXL']}>Shopping Cart</Heading>
      </Stack>
      <Cart />
    </Flex>
  </MainLayout>
)

export default ShoppingCartPage
