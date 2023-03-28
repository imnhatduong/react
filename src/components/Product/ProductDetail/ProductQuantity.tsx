import { Box, Button, HStack, Text, VStack } from '@chakra-ui/react'
import React, { memo } from 'react'

interface IProps {
  quantity: number
  onHandleSubQuantity: () => void
  onHandleSumQuantity: () => void
  disableLabel?: boolean
}

const ProductQuantity = memo(
  ({ quantity, onHandleSubQuantity, onHandleSumQuantity, disableLabel = false }: IProps) => (
    <VStack w='full' alignItems='flex-start' style={{ margin: 0 }}>
      <Text
        display={`${disableLabel ? 'none' : 'flex'}`}
        size={['16', '25']}
        variant='small'
        pb={['10px', '25px']}
      >
        Quantity
      </Text>
      <HStack style={{ margin: 0 }} gap='20px' height='36px'>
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
  ),
)

ProductQuantity.displayName = 'ProductProductQuantity'

export default ProductQuantity
