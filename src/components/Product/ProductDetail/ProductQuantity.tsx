import { Box, Button, HStack, Text, VStack } from '@chakra-ui/react'
import React, { memo } from 'react'

interface IProps {
  quantity: number
  onHandleSubQuantity: () => void
  onHandleSumQuantity: () => void
}

const ProductQuantity = memo(({ quantity, onHandleSubQuantity, onHandleSumQuantity }: IProps) => (
  <VStack w='full' alignItems='flex-start' style={{ margin: 0 }} pt={['15px', '25px', '25px']}>
    <Text size={['16', '25']} variant='small'>
      Quantity
    </Text>
    <HStack style={{ margin: 0 }} pt={['10px', '25px', '25px']} gap='20px' height='36px'>
      <Button
        variant='ghost'
        minW='max-content'
        style={{ margin: 0 }}
        onClick={onHandleSubQuantity}
      >
        <Text size={['20', '25']} variant='redScheme'>
          -
        </Text>
      </Button>
      <Box style={{ margin: 0 }}>
        <Text size={['20', '25']}>{quantity}</Text>
      </Box>
      <Button
        variant='ghost'
        minW='max-content'
        style={{ margin: 0 }}
        onClick={onHandleSumQuantity}
      >
        <Text size={['20', '25']} variant='greenScheme'>
          +
        </Text>
      </Button>
    </HStack>
  </VStack>
))

ProductQuantity.displayName = 'ProductProductQuantity'

export default ProductQuantity
