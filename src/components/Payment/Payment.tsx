import { SimpleGrid, Stack, Text, useRadioGroup } from '@chakra-ui/react'
import React, { useState } from 'react'
import { BANK, DIGITALWALLET, MINIMARKET, PAYMENT } from '~/data/pays'
import ListPay from './ListPay'

const Payment = () => {
  const [payment, setPayment] = useState('')

  const { getRadioProps, getRootProps } = useRadioGroup({
    defaultValue: payment,
    onChange: setPayment,
  })

  return (
    <SimpleGrid style={{ margin: 0 }} columns={[1, 4]} w='full' {...getRootProps()}>
      <Stack w='full'>
        <Text size={['16', '18']} variant='large'>
          Minimarket
        </Text>
        <ListPay items={MINIMARKET} getRadioProps={getRadioProps} />
      </Stack>
      <Stack w='full'>
        <Text size={['16', '18']} variant='large'>
          Digital Wallet
        </Text>
        <ListPay items={DIGITALWALLET} getRadioProps={getRadioProps} />
      </Stack>
      <Stack w='full'>
        <Text size={['16', '18']} variant='large'>
          Bank International Payment
        </Text>
        <ListPay items={BANK} getRadioProps={getRadioProps} />
      </Stack>
      <Stack w='full'>
        <Text size={['16', '18']} variant='large'>
          International Payment
        </Text>
        <ListPay items={PAYMENT} getRadioProps={getRadioProps} />
      </Stack>
    </SimpleGrid>
  )
}

export default Payment
