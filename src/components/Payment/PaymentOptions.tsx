import { SimpleGrid, Stack, Text, useRadioGroup } from '@chakra-ui/react'
import React, { useState } from 'react'
import { BANK, DIGITALWALLET, MINIMARKET, PAYMENT } from '~/data/pays'
import RadioBoxImageList from '../Common/RadioBoxImageList'

const PaymentOptions = () => {
  const [paymentOption, setPaymentOption] = useState('')

  const { getRadioProps, getRootProps } = useRadioGroup({
    defaultValue: paymentOption,
    onChange: setPaymentOption,
  })

  return (
    <SimpleGrid style={{ margin: 0 }} columns={[1, 4]} w='full' {...getRootProps()}>
      <Stack w='full'>
        <Text size={['16', '18']} variant='large'>
          Minimarket
        </Text>
        <RadioBoxImageList items={MINIMARKET} getRadioProps={getRadioProps} />
      </Stack>
      <Stack w='full'>
        <Text size={['16', '18']} variant='large'>
          Digital Wallet
        </Text>
        <RadioBoxImageList items={DIGITALWALLET} getRadioProps={getRadioProps} />
      </Stack>
      <Stack w='full'>
        <Text size={['16', '18']} variant='large'>
          Bank International Payment
        </Text>
        <RadioBoxImageList items={BANK} getRadioProps={getRadioProps} />
      </Stack>
      <Stack w='full'>
        <Text size={['16', '18']} variant='large'>
          International Payment
        </Text>
        <RadioBoxImageList items={PAYMENT} getRadioProps={getRadioProps} />
      </Stack>
    </SimpleGrid>
  )
}

export default PaymentOptions
