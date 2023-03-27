// Libs
import React, { useState } from 'react'
import {
  Flex,
  Heading,
  Input,
  Button,
  InputGroup,
  Stack,
  InputLeftElement,
  FormControl,
  FormHelperText,
  InputRightElement,
  HStack,
  IconButton,
  Text,
  ButtonGroup,
} from '@chakra-ui/react'
import { ViewIcon, ViewOffIcon } from '@chakra-ui/icons'
import Link from 'next/link'

// Components
import BagIcon from '~/components/Icons/BagIcon'
import BrandIcon from '~/components/Icons/BrandIcon'
import Slider from '~/components/Slider'
import UserIcon from '~/components/Icons/UserIcon'
import ClockIcon from '~/components/Icons/ClockIcon'
import GoogleIcon from '~/components/Icons/GoogleIcon'
import FacebookIcon from '~/components/Icons/FacebookIcon'
import { SlideData } from '~/data/slider'

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false)

  const handleShowClick = () => setShowPassword(!showPassword)

  return (
    <Flex
      flexDirection={['column', 'row']}
      width='full'
      height='100vh'
      backgroundColor='white'
      alignItems='center'
    >
      <Stack
        width='full'
        flexDir='column'
        p='5'
        pl={['5', '100px']}
        pr={['5', '77px']}
        bgColor='blue.50'
        height='100vh'
        justifyContent='center'
      >
        <HStack alignItems='end' pt='5px'>
          <BagIcon width={['25px', '33px']} height={['27px', '38px']} fill='black' />
          <BrandIcon
            width={['63px', '88px']}
            height={['15px', '20px']}
            viewBox='0 0 63 15'
            fill='black'
          />
        </HStack>
        <Heading variant={['extraBoldMD', 'extraBoldXL']} py={['5', '50px']}>
          Furniture Marketplace
        </Heading>
        <Slider
          slides={SlideData}
          timerChange={3000}
          heightSlider={['200px', '547px']}
          sxControl={{ boxSize: ['8px', '15px'] }}
        />
      </Stack>
      <Stack
        width='full'
        flexDir='column'
        height='100vh'
        justifyContent='center'
        p='5'
        pl={['5', '90px']}
        pr={['5', '90px']}
      >
        <Heading variant={['extraBoldMD', 'extraBoldXL']} pb={['5', '50px']}>
          Login to Shop Bag
        </Heading>
        <Stack style={{ marginTop: 0 }} height={['max-content', '545px']}>
          <form>
            <FormControl>
              <InputGroup>
                <InputLeftElement
                  pointerEvents='none'
                  height='100%'
                  w='max-content'
                  pl={['20px', '30px']}
                >
                  <UserIcon
                    width={['16px', '24px']}
                    height={['16px', '24px']}
                    viewBox='0 0 16 16'
                  />
                </InputLeftElement>
                <Input
                  type='text'
                  placeholder='Username'
                  variant='outline'
                  size={['sm', 'lg']}
                  sx={{
                    borderRadius: '10px !important',
                    pl: ['56px !important', '70px !important'],
                  }}
                />
              </InputGroup>
            </FormControl>
            <FormControl py='15px' pb={['15px', '30px']}>
              <InputGroup>
                <InputLeftElement
                  pointerEvents='none'
                  height='100%'
                  w='max-content'
                  pl={['20px', '30px']}
                >
                  <ClockIcon
                    width={['16px', '24px']}
                    height={['16px', '24px']}
                    viewBox='0 0 16 21'
                  />
                </InputLeftElement>
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder='Password'
                  variant='outline'
                  size={['sm', 'lg']}
                  sx={{
                    borderRadius: '10px !important',
                    pl: ['56px !important', '70px !important'],
                  }}
                />
                <InputRightElement height={['52px', '66px']} paddingRight={['20px', '25px']}>
                  <IconButton
                    variant='ghost'
                    aria-label='Call Sage'
                    fontSize='24px'
                    onClick={handleShowClick}
                    icon={
                      showPassword ? (
                        <ViewIcon width={['22px', '24px']} />
                      ) : (
                        <ViewOffIcon width={['22px', '24px']} />
                      )
                    }
                  />
                </InputRightElement>
              </InputGroup>
              <FormHelperText textAlign='right'>
                {/* <Link>forgot password?</Link> */}
              </FormHelperText>
            </FormControl>
            <Button type='submit' size={['sm', 'lg']}>
              Login
            </Button>
          </form>
          <Stack width='full' flexDir='row' alignItems='center' pt='15px'>
            <Text fontWeight='light' variant='medium' color='gray.400'>
              Didn’t Have Account?
            </Text>
            <Link href='/auth/signin' style={{ marginTop: '0', paddingLeft: '4px' }}>
              <Text fontWeight='regular' variant='medium'>
                Register
              </Text>
            </Link>
          </Stack>
          <Stack width='full' flexDir={['column', 'row']} pt={['25px', '45px']}>
            <ButtonGroup width='full' flexDir={['column', 'row']} spacing={0}>
              <Button
                leftIcon={
                  <GoogleIcon
                    width={['16px', '24px']}
                    height={['16px', '24px']}
                    viewBox='0 0 16 16'
                    fill='none'
                  />
                }
                bgColor='red.600'
                mb={['15px', '0']}
                mr={['0', '16px']}
                size={['sm', 'lg']}
              >
                <Text pl={['2px', '15px']}>Google</Text>
              </Button>
              <Button
                leftIcon={
                  <FacebookIcon
                    width={['8px', '13px']}
                    height={['16px', '25px']}
                    viewBox='0 0 8 16'
                    fill='none'
                  />
                }
                colorScheme='facebook'
                variant='solid'
                size={['sm', 'lg']}
              >
                <Text pl={['2px', '15px']}>Facebook</Text>
              </Button>
            </ButtonGroup>
          </Stack>
        </Stack>
      </Stack>
    </Flex>
  )
}

export default SignIn
