import { Flex, Heading, Stack } from '@chakra-ui/react'
import PaymentOptions from '~/components/Payment/PaymentOptions'
import React from 'react'
import ButtonGroup from '~/components/Common/ButtonGroup'
import MainLayout from '~/Layouts/MainLayout'

const PaymentPage = () => (
  <MainLayout title='Shop Bag | Payment' description='You can payment with options you want'>
    <Flex w='full' flexDir='column' p={['30px 20px', '50px 100px']}>
      <Stack flexDir='row' justifyContent='flex-start' alignItems='center' pb={['25px', '50px']}>
        <Heading variant={['extraBoldMD', 'extraBoldXL']}>Payment</Heading>
      </Stack>

      <PaymentOptions />
      <Stack w='full' alignItems='flex-end' mt={['25px', '50px']}>
        <ButtonGroup firstName='Pay Now' lastName='Back to Shipping Data' lastPath='/' />
      </Stack>
    </Flex>
  </MainLayout>
)

export default PaymentPage
