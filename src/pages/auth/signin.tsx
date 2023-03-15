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
import { SlideData } from '~/data/slideData'

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false)

  const handleShowClick = () => setShowPassword(!showPassword)

  return (
    <Flex
      flexDirection={{ base: 'column', md: 'column', lg: 'row' }}
      width='full'
      height='100vh'
      backgroundColor='white'
      alignItems='center'
    >
      <Stack
        width='full'
        flexDir='column'
        p='5'
        pl={{ base: '5', md: '100px', lg: '100px' }}
        pr={{ base: '5', md: '77px', lg: '77px' }}
        bgColor='blue.50'
        height='100vh'
        justifyContent='center'
      >
        <HStack alignItems='end' pt='5px'>
          <BagIcon
            width={{ base: '25px', md: '33px', lg: '33px' }}
            height={{ base: '27px', md: '38px', lg: '38px' }}
            fill='none'
          />
          <BrandIcon
            width={{ base: '63px', md: '88px', lg: '88px' }}
            height={{ base: '15px', md: '20px', lg: '20px' }}
            viewBox='0 0 63 15'
            fill='none'
          />
        </HStack>
        <Heading
          color='teal.400'
          fontSize={{ base: '22', md: '40', lg: '40' }}
          fontWeight='extrabold'
          py={{ base: '5', md: '50px', lg: '50px' }}
        >
          Furniture Marketplace
        </Heading>
        <Slider dataSlider={SlideData} timerChange={3000} />
      </Stack>
      <Stack
        width='full'
        flexDir='column'
        height='100vh'
        justifyContent='center'
        p='5'
        pl={{ base: '5', md: '90px', lg: '90px' }}
        pr={{ base: '5', md: '90px', lg: '230px' }}
      >
        <Heading
          color='teal.400'
          fontSize={{ base: '22', md: '40', lg: '40' }}
          fontWeight='extrabold'
          pb={{ base: '5', md: '50px', lg: '50px' }}
        >
          Login to Shop Bag
        </Heading>
        <form style={{ marginTop: 0 }}>
          <FormControl>
            <InputGroup>
              <InputLeftElement
                pointerEvents='none'
                height={{ base: '52px', md: '66px', lg: '66px' }}
                pl={{ base: '20px', md: '30px', lg: '30px' }}
              >
                <UserIcon
                  width={{ base: '16px', md: '24px', lg: '24px' }}
                  height={{ base: '16px', md: '24px', lg: '24px' }}
                  viewBox='0 0 16 16'
                />
              </InputLeftElement>
              <Input
                type='text'
                placeholder='Username'
                fontSize={{ base: '16px', md: '20px', lg: '20px' }}
                borderRadius='10px'
                height={{ base: '52px', md: '66px', lg: '66px' }}
                pl={{ base: '56px', md: '64px', lg: '64px' }}
              />
            </InputGroup>
          </FormControl>
          <FormControl py='15px' pb={{ base: '15px', md: '30px', lg: '30px' }}>
            <InputGroup>
              <InputLeftElement
                pointerEvents='none'
                height={{ base: '52px', md: '66px', lg: '66px' }}
                pl={{ base: '20px', md: '30px', lg: '30px' }}
              >
                <ClockIcon
                  width={{ base: '16px', md: '24px', lg: '24px' }}
                  height={{ base: '16px', md: '24px', lg: '24px' }}
                  viewBox='0 0 16 21'
                />
              </InputLeftElement>
              <Input
                type={showPassword ? 'text' : 'password'}
                borderRadius='10px'
                placeholder='Password'
                fontSize={{ base: '16px', md: '20px', lg: '20px' }}
                height={{ base: '52px', md: '66px', lg: '66px' }}
                pl={{ base: '56px', md: '64px', lg: '64px' }}
              />
              <InputRightElement
                height={{ base: '52px', md: '66px', lg: '66px' }}
                paddingRight={{ base: '20px', md: '25px', lg: '25px' }}
              >
                <IconButton
                  variant='ghost'
                  colorScheme='teal'
                  aria-label='Call Sage'
                  fontSize='24px'
                  onClick={handleShowClick}
                  icon={
                    showPassword ? (
                      <ViewIcon width={{ base: '22px', md: '24px', lg: '24px' }} />
                    ) : (
                      <ViewOffIcon width={{ base: '22px', md: '24px', lg: '24px' }} />
                    )
                  }
                />
              </InputRightElement>
            </InputGroup>
            <FormHelperText textAlign='right'>{/* <Link>forgot password?</Link> */}</FormHelperText>
          </FormControl>
          <Button
            borderRadius='10px'
            type='submit'
            variant='solid'
            colorScheme='blackAlpha'
            width='full'
            height={{ base: '52px', md: '66px', lg: '66px' }}
            fontSize={{ base: '16px', md: '20px', lg: '20px' }}
          >
            Login
          </Button>
        </form>
        <Stack width='full' flexDir='row' alignItems='center' pt='15px'>
          <Text fontWeight='regular' fontSize={{ base: '16px', md: '20px', lg: '20px' }}>
            Didn’t Have Account?
          </Text>
          <Link href='/auth/signin' style={{ marginTop: '0', paddingLeft: '4px' }}>
            <Text fontWeight='semibold' fontSize={{ base: '16px', md: '20px', lg: '20px' }}>
              Register
            </Text>
          </Link>
        </Stack>
        <Stack
          width='full'
          flexDir={{ base: 'column', md: 'row', lg: 'row' }}
          pt={{ base: '25px', md: '45px', lg: '45px' }}
          // pb={{ base: '0', md: '232px', lg: '232px' }}
        >
          <ButtonGroup width='full' flexDir={{ base: 'column', md: 'row', lg: 'row' }} spacing={0}>
            <Button
              leftIcon={
                <GoogleIcon
                  width={{ base: '16px', md: '24px', lg: '24px' }}
                  height={{ base: '16px', md: '24px', lg: '24px' }}
                  viewBox='0 0 16 16'
                  fill='none'
                />
              }
              colorScheme='red'
              variant='solid'
              size='lg'
              width='full'
              borderRadius='10px'
              mb={{ base: '15px', md: '0', lg: '0' }}
              mr={{ base: '0', md: '16px', lg: '16px' }}
              height={{ base: '52px', md: '66px', lg: '66px' }}
            >
              <Text
                fontSize={{ base: '16px', md: '20px', lg: '20px' }}
                fontWeight='semibold'
                pl={{ base: '2px', md: '15px', lg: '15px' }}
              >
                Google
              </Text>
            </Button>
            <Button
              leftIcon={
                <FacebookIcon
                  width={{ base: '8px', md: '13px', lg: '13px' }}
                  height={{ base: '16px', md: '25px', lg: '25px' }}
                  viewBox='0 0 8 16'
                  fill='none'
                />
              }
              colorScheme='facebook'
              variant='solid'
              size='lg'
              width='full'
              borderRadius='10px'
              height={{ base: '52px', md: '66px', lg: '66px' }}
            >
              <Text
                fontSize={{ base: '16px', md: '20px', lg: '20px' }}
                fontWeight='semibold'
                pl={{ base: '2px', md: '15px', lg: '15px' }}
              >
                Facebook
              </Text>
            </Button>
          </ButtonGroup>
        </Stack>
      </Stack>
    </Flex>
  )
}

export default SignIn
