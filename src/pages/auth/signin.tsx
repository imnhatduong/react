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
      flexDirection={['column', 'column', 'row']}
      width='full'
      height='100vh'
      backgroundColor='white'
      alignItems='center'
    >
      <Stack
        width='full'
        flexDir='column'
        p='5'
        pl={['5', '100px', '100px']}
        pr={['5', '77px', '77px']}
        bgColor='blue.50'
        height='100vh'
        justifyContent='center'
      >
        <HStack alignItems='end' pt='5px'>
          <BagIcon
            width={['25px', '33px', '33px']}
            height={['27px', '38px', '38px']}
            fill='black'
          />
          <BrandIcon
            width={['63px', '88px', '88px']}
            height={['15px', '20px', '20px']}
            viewBox='0 0 63 15'
            fill='black'
          />
        </HStack>
        <Heading
          color='teal.400'
          fontSize={['22', '40', '40']}
          fontWeight='extrabold'
          py={['5', '50px', '50px']}
        >
          Furniture Marketplace
        </Heading>
        <Slider slides={SlideData} timerChange={3000} />
      </Stack>
      <Stack
        width='full'
        flexDir='column'
        height='100vh'
        justifyContent='center'
        p='5'
        pl={['5', '90px', '90px']}
        pr={['5', '90px', '230px']}
      >
        <Heading
          color='teal.400'
          fontSize={['22', '40', '40']}
          fontWeight='extrabold'
          pb={['5', '50px', '50px']}
        >
          Login to Shop Bag
        </Heading>
        <form style={{ marginTop: 0 }}>
          <FormControl>
            <InputGroup>
              <InputLeftElement
                pointerEvents='none'
                height={['52px', '66px', '66px']}
                pl={['20px', '30px', '30px']}
              >
                <UserIcon
                  width={['16px', '24px', '24px']}
                  height={['16px', '24px', '24px']}
                  viewBox='0 0 16 16'
                />
              </InputLeftElement>
              <Input
                type='text'
                placeholder='Username'
                fontSize={['16px', '20px', '20px']}
                borderRadius='10px'
                height={['52px', '66px', '66px']}
                pl={['56px', '64px', '64px']}
              />
            </InputGroup>
          </FormControl>
          <FormControl py='15px' pb={['15px', '30px', '30px']}>
            <InputGroup>
              <InputLeftElement
                pointerEvents='none'
                height={['52px', '66px', '66px']}
                pl={['20px', '30px', '30px']}
              >
                <ClockIcon
                  width={['16px', '24px', '24px']}
                  height={['16px', '24px', '24px']}
                  viewBox='0 0 16 21'
                />
              </InputLeftElement>
              <Input
                type={showPassword ? 'text' : 'password'}
                borderRadius='10px'
                placeholder='Password'
                fontSize={['16px', '20px', '20px']}
                height={['52px', '66px', '66px']}
                pl={['56px', '64px', '64px']}
              />
              <InputRightElement
                height={['52px', '66px', '66px']}
                paddingRight={['20px', '25px', '25px']}
              >
                <IconButton
                  variant='ghost'
                  colorScheme='teal'
                  aria-label='Call Sage'
                  fontSize='24px'
                  onClick={handleShowClick}
                  icon={
                    showPassword ? (
                      <ViewIcon width={['22px', '24px', '24px']} />
                    ) : (
                      <ViewOffIcon width={['22px', '24px', '24px']} />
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
            height={['52px', '66px', '66px']}
            fontSize={['16px', '20px', '20px']}
          >
            Login
          </Button>
        </form>
        <Stack width='full' flexDir='row' alignItems='center' pt='15px'>
          <Text fontWeight='regular' fontSize={['16px', '20px', '20px']}>
            Didn’t Have Account?
          </Text>
          <Link href='/auth/signin' style={{ marginTop: '0', paddingLeft: '4px' }}>
            <Text fontWeight='semibold' fontSize={['16px', '20px', '20px']}>
              Register
            </Text>
          </Link>
        </Stack>
        <Stack
          width='full'
          flexDir={['column', 'row', 'row']}
          pt={['25px', '45px', '45px']}
          // pb={['0','232px','232px' }}
        >
          <ButtonGroup width='full' flexDir={['column', 'row', 'row']} spacing={0}>
            <Button
              leftIcon={
                <GoogleIcon
                  width={['16px', '24px', '24px']}
                  height={['16px', '24px', '24px']}
                  viewBox='0 0 16 16'
                  fill='none'
                />
              }
              colorScheme='red'
              variant='solid'
              size='lg'
              width='full'
              borderRadius='10px'
              mb={['15px', '0', '0']}
              mr={['0', '16px', '16px']}
              height={['52px', '66px', '66px']}
            >
              <Text
                fontSize={['16px', '20px', '20px']}
                fontWeight='semibold'
                pl={['2px', '15px', '15px']}
              >
                Google
              </Text>
            </Button>
            <Button
              leftIcon={
                <FacebookIcon
                  width={['8px', '13px', '13px']}
                  height={['16px', '25px', '25px']}
                  viewBox='0 0 8 16'
                  fill='none'
                />
              }
              colorScheme='facebook'
              variant='solid'
              size='lg'
              width='full'
              borderRadius='10px'
              height={['52px', '66px', '66px']}
            >
              <Text
                fontSize={['16px', '20px', '20px']}
                fontWeight='semibold'
                pl={['2px', '15px', '15px']}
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
