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
      <Button color='black' width='full' bgColor='blue.50' size={['sm', 'lg']}>
        Login
      </Button>
    </NextLink>
  </VStack>
)

export default UserLinks
