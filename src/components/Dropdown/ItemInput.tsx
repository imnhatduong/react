import { FormControl, Input, InputGroup, InputLeftElement, Text } from '@chakra-ui/react'
import React from 'react'

interface IProps {
  placeholder?: string
}

const ItemInput = ({ placeholder }: IProps) => (
  <FormControl style={{ margin: 0 }} pt='10px'>
    <InputGroup>
      <InputLeftElement
        w='56px'
        pointerEvents='none'
        borderLeftRadius='5px'
        borderY='solid 1px #CACACA'
        borderLeft='solid 1px #CACACA'
        bgColor='#E6E6E6'
      >
        <Text size='20' variant='small'>
          $
        </Text>
      </InputLeftElement>
      <Input
        type='number'
        placeholder={placeholder || ''}
        variant='outline'
        pl='76px'
        borderRadius='5px'
      />
    </InputGroup>
  </FormControl>
)

export default ItemInput
