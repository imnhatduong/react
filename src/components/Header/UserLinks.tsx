import { Button, VStack } from '@chakra-ui/react'
import React from 'react'
import NextLink from 'next/link'

const UserLinks = () => (
  <VStack w='full'>
    <NextLink href='/' passHref>
      Shopping Cart
    </NextLink>
    <NextLink
      href='/'
      passHref
      style={{
        marginTop: '20px',
      }}
    >
      Wishlist
    </NextLink>
    <NextLink
      href='/'
      passHref
      style={{
        marginTop: '20px',
      }}
    >
      Sign Up
    </NextLink>
    <NextLink
      href='/'
      passHref
      style={{
        marginTop: '20px',
        width: '100%',
      }}
    >
      <Button
        color='black'
        borderRadius='10px'
        width='full'
        variant='solid'
        bgColor='blue.50'
        height={['52px', '66px', '66px']}
        fontSize={['sm', 'md', 'md']}
      >
        Login
      </Button>
    </NextLink>
  </VStack>
)

export default UserLinks
