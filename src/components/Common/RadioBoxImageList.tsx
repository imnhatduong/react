// Libs
import React, { memo } from 'react'
import { HStack, UseRadioProps, VStack } from '@chakra-ui/react'
import Image, { StaticImageData } from 'next/legacy/image'
import ItemRadioBox from './ItemRadioBox'

type TRadioBoxImageList = {
  id: number
  value: string
  image: StaticImageData
  altImage: string
}

interface IProps {
  items: TRadioBoxImageList[]
  getRadioProps: ({ value }: { value: string }) => UseRadioProps
}

const RadioBoxImageList = memo(({ items, getRadioProps }: IProps) => (
  <VStack style={{ margin: 0 }} w='full' alignItems='flex-start'>
    {items.map((item) => (
      <HStack key={item.id} gap='10px'>
        <ItemRadioBox {...getRadioProps({ value: item.value })} />
        <Image
          src={item.image}
          alt={item.altImage}
          width='100'
          height='50'
          layout='fixed'
          objectFit='contain'
          priority
        />
      </HStack>
    ))}
  </VStack>
))

RadioBoxImageList.displayName = 'RadioBoxImageList'

export default RadioBoxImageList
