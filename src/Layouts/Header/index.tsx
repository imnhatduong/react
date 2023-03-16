import React, { useState } from 'react'
import { Flex, IconButton, Stack } from '@chakra-ui/react'
import { HamburgerIcon, CloseIcon } from '@chakra-ui/icons'
import NextLink from 'next/link'

export const Header = () => {
  const [display, changeDisplay] = useState(false)
  return (
    <Flex flexDir='column' width='full' p='30px 20px' bgColor='black' color='white'>
      <Stack>
        {/* Desktop */}
        <Flex display={['none', 'none', 'flex', 'flex']}>
          <NextLink href='/' passHref>
            Home
          </NextLink>
        </Flex>

        {/* Mobile */}
        <IconButton
          aria-label='Open Menu'
          size='lg'
          mr={2}
          icon={display ? <CloseIcon /> : <HamburgerIcon />}
          onClick={() => changeDisplay(!display)}
          display={['flex', 'flex', 'none', 'none']}
        />
      </Stack>

      {/* Mobile Content */}
      <Flex
        w='100vw'
        display={display ? 'flex' : 'none'}
        bgColor='gray.50'
        h='100vh'
        pos='fixed'
        top='100px'
        left='0'
        overflowY='auto'
        flexDir='column'
      >
        <Flex flexDir='column' align='center'>
          <NextLink href='/' passHref>
            Home
          </NextLink>
        </Flex>
      </Flex>
    </Flex>
  )
}
