import { Flex, Heading, Stack } from '@chakra-ui/react'
import React from 'react'
import ShippingForm from '~/components/Shipping/ShippingForm'
import MainLayout from '~/Layouts/MainLayout'

const ShippingDataPage = () => (
  <MainLayout title='Shop Bag | Shipping Data' description='We need your information to ship'>
    <Flex w='full' flexDir='column' p={['30px 20px', '50px 100px']}>
      <Stack flexDir='row' justifyContent='flex-start' alignItems='center' pb={['10px', '35px']}>
        <Heading variant={['extraBoldMD', 'extraBoldXL']}>Shipping Data</Heading>
      </Stack>

      <ShippingForm />
    </Flex>
  </MainLayout>
)

export default ShippingDataPage
