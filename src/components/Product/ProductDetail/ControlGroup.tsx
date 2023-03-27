import React from 'react'
import { Button, ButtonGroup, Text } from '@chakra-ui/react'
import CartIcon from '~/components/Icons/CartIcon'
import WishlistIcon from '~/components/Icons/WishlistIcon'

const ControlGroup = () => (
  <ButtonGroup width={['full', '50%']} flexDir={['column', 'row']} spacing={0} pl={[0, '50px']}>
    <Button
      leftIcon={
        <CartIcon
          width={['16px', '24px']}
          height={['16px', '24px']}
          viewBox='0 0 24 24'
          fill='white'
          stroke='white'
          strokeWidth='0.25'
        />
      }
      size={['sm', 'md']}
      mb={['15px', '0']}
      mr={['0', '16px']}
    >
      <Text size={['16', '20']} variant='small'>
        Add to Cart
      </Text>
    </Button>
    <Button
      leftIcon={
        <WishlistIcon
          width={['16px', '24px']}
          height={['16px', '24px']}
          viewBox='0 0 24 22'
          fill='black'
          stroke='black'
        />
      }
      variant='outline'
      size={['sm', 'md']}
    >
      <Text size={['16', '20']} variant='small'>
        Add to Wishlist
      </Text>
    </Button>
  </ButtonGroup>
)

export default ControlGroup
