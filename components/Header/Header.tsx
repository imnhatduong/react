'use client'

// Libs
import React, { useCallback, useState } from 'react'
import { Container, Flex, HStack, Stack } from '@chakra-ui/react'
import NextLink from 'next/link'

// Components
import type { SubmitHandler } from 'react-hook-form'
import Brand from './Brand'
import type { SearchValue } from './SearchForm'
import SearchForm from './SearchForm'
import SearchMenu from './SearchMenu'
import HamburgerMenu from './HamburgerMenu'
import Navigation from './Navigation'

const Header = () => {
  const [toggleMenu, setToggleMenu] = useState(false)
  const [toggleSearchForm, setToggleSearch] = useState(false)

  // handle toggle menu in mobile screen
  const handleToggleMenu = useCallback(() => {
    setToggleMenu(!toggleMenu)
  }, [toggleMenu])

  // handle toggle search form in mobile screen
  const handleToggleSearch = useCallback(() => {
    setToggleSearch(!toggleSearchForm)
  }, [toggleSearchForm])

  // Function submit search form
  const handleSubmit: SubmitHandler<SearchValue> = useCallback((_) => {
    setToggleMenu(false)
    setToggleSearch(false)
  }, [])

  return (
    <Container
      as='header'
      margin={0}
      position='fixed'
      zIndex={1}
      maxW='100%'
      height={[77, 120]}
      px={['0', 'calc((100% - 90rem)/2)']}
      backgroundColor='white'
    >
      <Flex
        width='full'
        height='full'
        p={['15px 20px', '30px 100px']}
        bgColor='white'
        justifyContent='space-between'
        alignItems='center'
        color='black'
        margin='auto'
      >
        <Stack
          style={{ margin: 0 }}
          display={[
            `${toggleSearchForm ? 'none' : 'flex'}`,
            `${toggleSearchForm ? 'none' : 'flex'}`,
            'flex',
            'flex',
          ]}
        >
          <NextLink href='/' passHref>
            <Brand />
          </NextLink>
        </Stack>

        {/** Search form of large screen */}
        <SearchForm displayScreen={['none', 'none', 'flex', 'flex']} onSubmit={handleSubmit} />

        {/** Search form of small screen */}
        <Stack
          w='full'
          style={{ margin: 0 }}
          display={[
            `${toggleSearchForm ? 'flex' : 'none'}`,
            `${toggleSearchForm ? 'flex' : 'none'}`,
            'none',
            'none',
          ]}
        >
          <SearchForm displayScreen={toggleSearchForm ? 'flex' : 'none'} onSubmit={handleSubmit} />
        </Stack>

        {/** For mobile screen */}
        <HStack py='7px' style={{ marginTop: '0' }} display={toggleSearchForm ? 'none' : 'flex'}>
          <SearchMenu onHandleToggleSearch={handleToggleSearch} />
          <HamburgerMenu toggleMenu={toggleMenu} onHandleToggleMenu={handleToggleMenu} />
        </HStack>

        <Navigation toggleMenu={toggleMenu} />
      </Flex>
    </Container>
  )
}

export default Header
