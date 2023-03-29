// Libs
import React, { memo } from 'react'
import { HStack, VStack } from '@chakra-ui/react'
import Image, { StaticImageData } from 'next/legacy/image'
import ItemRadioBox from '../Common/ItemRadioBox'

type TListPay = {
  id: number
  value: string
  image: StaticImageData
  altImage: string
}

interface IProps {
  items: TListPay[]
  getRadioProps: any
}

const ListPay = memo(({ items, getRadioProps }: IProps) => (
  <VStack style={{ margin: 0 }} w='full' alignItems='flex-start'>
    {items.map((item) => (
      <HStack key={item.id}>
        <ItemRadioBox {...getRadioProps({ value: item.value })} />
        <Image
          src={item.image}
          alt={item.altImage}
          width='100'
          height='50'
          layout='fixed'
          objectFit='none'
          priority
        />
      </HStack>
    ))}
  </VStack>
))

ListPay.displayName = 'ListPay'

export default ListPay
