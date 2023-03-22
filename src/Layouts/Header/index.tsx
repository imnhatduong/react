// Libs
import React, { FormEvent, useCallback, useState } from 'react'
import { Flex, HStack, Stack } from '@chakra-ui/react'

// Components
import SearchForm from '~/components/Header/SearchForm'
import Brand from '~/components/Header/Brand'
import HamburgerMenu from '~/components/Header/HamburgerMenu'
import SearchMenu from '~/components/Header/SearchMenu'
import Navigation from '~/components/Header/Navigation'

export const Header = () => {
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

  const handleSearch = useCallback((event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }, [])

  const handleSearchInMobileScreen = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      setToggleSearch(!toggleSearchForm)
    },
    [toggleSearchForm],
  )

  return (
    <Flex
      flexDir='column'
      width='full'
      p={['15px 20px', '30px 100px', '30px 100px']}
      bgColor='white'
      color='black'
    >
      <Stack>
        <Stack
          flexDir='row'
          width='full'
          justifyContent='space-between'
          alignItems='center'
          style={{ marginTop: '0' }}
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
            <Brand />
          </Stack>

          {/** Search form of large screen */}
          <SearchForm
            onHandleSearchForm={handleSearch}
            displayScreen={['none', 'none', 'flex', 'flex']}
          />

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
            <SearchForm
              onHandleSearchForm={handleSearchInMobileScreen}
              displayScreen={toggleSearchForm ? 'flex' : 'none'}
            />
          </Stack>

          {/** For mobile screen */}
          <HStack py='7px' style={{ marginTop: '0' }} display={toggleSearchForm ? 'none' : 'flex'}>
            <SearchMenu onHandleToggleSearch={handleToggleSearch} />
            <HamburgerMenu toggleMenu={toggleMenu} onHandleToggleMenu={handleToggleMenu} />
          </HStack>

          <Navigation toggleMenu={toggleMenu} />
        </Stack>
      </Stack>
    </Flex>
  )
}
