// Libs
import React, { FormEvent, useState } from 'react'
import {
  Button,
  Flex,
  FormControl,
  HStack,
  IconButton,
  Input,
  InputGroup,
  InputRightElement,
  Stack,
  VStack,
} from '@chakra-ui/react'
import { CloseIcon } from '@chakra-ui/icons'
import NextLink from 'next/link'

// Components
import BurgerMenuIcon from '~/components/Icons/BurgerMenuIcon'
import BagIcon from '~/components/Icons/BagIcon'
import BrandIcon from '~/components/Icons/BrandIcon'
import SearchIcon from '~/components/Icons/SearchIcon'
import WishlistIcon from '~/components/Icons/WishlistIcon'
import CartIcon from '~/components/Icons/CartIcon'

export const Header = () => {
  const [toggleMenu, setToggleMenu] = useState(false)
  const [toggleSearchForm, setToggleSearch] = useState(false)

  // handle toggle menu in mobile screen
  const handleToggleMenu = () => {
    setToggleMenu(!toggleMenu)
  }

  // handle toggle search form in mobile screen
  const handleToggleSearch = () => {
    setToggleSearch(!toggleSearchForm)
  }

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  const handleSearchInMobileScreen = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setToggleSearch(!toggleSearchForm)
  }

  return (
    <Flex
      flexDir='column'
      width='full'
      p={['15px 20px', '30px 100px', '30px 100px']}
      bgColor='white'
      color='black'
    >
      <Stack>
        {/* Mobile */}
        <Stack
          flexDir='row'
          width='full'
          justifyContent='space-between'
          alignItems='center'
          style={{ marginTop: '0' }}
        >
          <HStack alignItems='end' py='7px' display={toggleSearchForm ? 'none' : 'flex'}>
            <BagIcon
              width={['25px', '33px', '33px']}
              height={['27px', '38px', '38px']}
              fill='black'
            />
            <BrandIcon
              width={['63px', '88px', '88px']}
              height={['14px', '20px', '20px']}
              viewBox='0 0 63 15'
              fill='black'
            />
          </HStack>
          <Stack
            width='full'
            px={['0', '50px', '50px']}
            display={['none', 'none', 'flex', 'flex']}
            style={{ marginTop: 0 }}
          >
            <form style={{ marginTop: 0 }} onSubmit={handleSearch}>
              <FormControl>
                <InputGroup>
                  <Input
                    type='text'
                    borderRadius='10px'
                    borderColor='black'
                    placeholder='Search here'
                    fontSize={['16px', '20px', '20px']}
                    height={['46px', '60px', '60px']}
                    pl={['15px', '25px', '25px']}
                  />
                  <InputRightElement
                    height={['46px', '60px', '60px']}
                    paddingRight={['15px', '25px', '25px']}
                  >
                    <IconButton
                      variant='ghost'
                      colorScheme='teal'
                      aria-label='Search'
                      icon={
                        <SearchIcon width='18px' height='18px' viewBox='0 0 18 18' fill='black' />
                      }
                      type='submit'
                    />
                  </InputRightElement>
                </InputGroup>
              </FormControl>
            </form>
          </Stack>
          <Stack
            width='full'
            px={['0', '50px', '50px']}
            display={toggleSearchForm ? 'flex' : 'none'}
            style={{ marginTop: 0 }}
          >
            <form style={{ marginTop: 0 }} onSubmit={handleSearchInMobileScreen}>
              <FormControl>
                <InputGroup>
                  <Input
                    type='text'
                    borderRadius='10px'
                    borderColor='black'
                    placeholder='Search here'
                    fontSize={['16px', '20px', '20px']}
                    height={['46px', '60px', '60px']}
                    pl={['15px', '25px', '25px']}
                  />
                  <InputRightElement
                    height={['46px', '60px', '60px']}
                    paddingRight={['15px', '25px', '25px']}
                  >
                    <IconButton
                      variant='ghost'
                      colorScheme='teal'
                      aria-label='Search'
                      icon={
                        <SearchIcon width='18px' height='18px' viewBox='0 0 18 18' fill='black' />
                      }
                      type='submit'
                    />
                  </InputRightElement>
                </InputGroup>
              </FormControl>
            </form>
          </Stack>
          <HStack py='7px' style={{ marginTop: '0' }} display={toggleSearchForm ? 'none' : 'flex'}>
            <IconButton
              variant='ghost'
              aria-label='Open Menu'
              size='sm'
              icon={<SearchIcon width='18px' height='18px' viewBox='0 0 18 18' fill='black' />}
              onClick={handleToggleSearch}
              display={['flex', 'flex', 'none', 'none']}
            />
            <IconButton
              style={{
                marginLeft: '18px',
              }}
              variant='ghost'
              aria-label='Open Menu'
              size='sm'
              icon={
                toggleMenu ? (
                  <CloseIcon width='20px' height='20px' fill='black' />
                ) : (
                  <BurgerMenuIcon width='25px' height='16px' viewBox='0 0 25 16' fill='black' />
                )
              }
              onClick={handleToggleMenu}
              display={['flex', 'flex', 'none', 'none']}
            />
          </HStack>
          <HStack
            display={['none', 'none', 'flex', 'flex']}
            style={{ marginTop: '0' }}
            spacing='50px'
          >
            <NextLink href='/' passHref>
              <CartIcon
                width='24px'
                height='24px'
                viewBox='0 0 24 24'
                fill='black'
                stroke='black'
                strokeWidth='0.25'
              />
            </NextLink>
            <NextLink href='/' passHref>
              <WishlistIcon
                width='24px'
                height='22px'
                viewBox='0 0 24 22'
                fill='black'
                stroke='black'
              />
            </NextLink>
            <HStack style={{ marginTop: '0' }} spacing='30px'>
              <NextLink
                href='/'
                passHref
                style={{
                  width: '100%',
                }}
              >
                <Button
                  color='black'
                  borderRadius='10px'
                  width='full'
                  variant='solid'
                  colorScheme='white'
                  height={['52px', '60px', '60px']}
                  fontSize={['16px', '20px', '20px']}
                  padding='0'
                >
                  Sign Up
                </Button>
              </NextLink>
              <NextLink
                href='/'
                passHref
                style={{
                  width: '100%',
                }}
              >
                <Button
                  color='black'
                  borderRadius='10px'
                  width='full'
                  minWidth='123px'
                  variant='solid'
                  colorScheme='blackAlpha'
                  height={['52px', '60px', '60px']}
                  fontSize={['16px', '20px', '20px']}
                >
                  Login
                </Button>
              </NextLink>
            </HStack>
          </HStack>
        </Stack>
      </Stack>

      {/* Mobile Content */}
      <Flex
        w='full'
        display={[
          `${!toggleMenu ? 'none' : 'flex'}`,
          `${!toggleMenu ? 'none' : 'flex'}`,
          'none',
          'none',
        ]}
        bgColor='white'
        h='100vh'
        pos='fixed'
        top='76px'
        left='0'
        overflowY='auto'
        flexDir='column'
        borderTop='1px solid black'
        p={5}
        zIndex='4'
      >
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
              fontSize={['16px', '20px', '20px']}
            >
              Login
            </Button>
          </NextLink>
        </VStack>
      </Flex>
    </Flex>
  )
}
