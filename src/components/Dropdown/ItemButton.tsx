import { Box, Button, Text } from '@chakra-ui/react'
import React from 'react'

interface IProps {
  handleClick: (value: string | number) => void
  name: string | number
  value: string | number
}

const ItemButton = ({ handleClick, name, value }: IProps) => (
  <Box w='full' pt='15px' pl='30px'>
    <Button
      w='full'
      maxHeight='30px'
      variant='ghost'
      size={['sm', 'md']}
      fontWeight='Regular'
      style={{ margin: 0 }}
      onClick={() => handleClick(value)}
      value={value}
    >
      <Text size={['16', '20']} lineHeight='30px'>
        {name}
      </Text>
    </Button>
  </Box>
)

export default ItemButton
