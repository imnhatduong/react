// Libs
import React from 'react'
import { Button, Flex, Heading, Stack, Text } from '@chakra-ui/react'
import Image from 'next/legacy/image'
import NextLink from 'next/link'

// Images
import BG_HERO from '~public/images/bg-hero.png'

// Components
import BubblesIcon from '~/components/Icons/BubblesIcon'

const Hero = () => (
  <Flex
    w='full'
    height={['629px', '780px']}
    flexDir={['column', 'row']}
    position='relative'
    mb='25px'
  >
    <Stack
      w='full'
      position='absolute'
      height={['250px', '650px']}
      width={['full', '50%']}
      zIndex='3'
    >
      <Image
        alt='Pictures of furniture sofa with background'
        src={BG_HERO}
        sizes='100vw'
        layout='fill'
        objectFit='cover'
        priority
      />
    </Stack>
    <Stack
      style={{
        margin: '0',
      }}
      display={['none', 'none', 'flex', 'flex']}
      zIndex='2'
      width='full'
      height='full'
      justifyContent='end'
      alignItems='center'
      pr='18px'
      paddingBottom='14px'
    >
      <BubblesIcon
        width='235px'
        height='235px'
        viewBox='0 0 235 235'
        fill='black'
        fillOpacity='0.2'
      />
    </Stack>
    <Stack
      w='full'
      position='absolute'
      height={['379px', '738px']}
      width={['full', '978px']}
      flexDir='column'
      p='20px'
      mt={['250px', '0']}
      ml={['0', '462px']}
      pl={['20px', '340px']}
      pr={['20px', '100px']}
      pt={['20px', '130px']}
      bgColor='blue.50'
      zIndex='1'
    />
    <Stack
      w='full'
      position='absolute'
      height={['379px', '738px']}
      width={['full', '978px']}
      flexDir='column'
      p='20px'
      mt={['250px', '0']}
      ml={['0', '462px']}
      pl={['20px', '340px']}
      pr={['20px', '100px']}
      pt={['20px', '130px']}
      bgColor='transparent'
      zIndex='3'
    >
      <Heading lineHeight={['30px', '68px']} w='full' variant={['extraBoldMD', 'extraBold2XL']}>
        Crafting Better Experience For Your Family
      </Heading>
      <Text size={['16', '20']} pt={['15px', '25px']} pb={['5px', '20px']}>
        We are the best furniture platform. We are already working on thousands of future home
        projects. Trust us, you will surely be satisfied
      </Text>
      <Stack
        style={{
          margin: '0',
        }}
        w='full'
        flexDir={['column', 'row']}
        maxW={['full', '454px']}
        py='20px'
      >
        <NextLink
          href='/'
          passHref
          style={{
            width: '100%',
            margin: '0',
          }}
        >
          <Button
            color='white'
            maxW={['full', '193px']}
            bgColor='black'
            size={['sm', 'md']}
            mb='15px'
          >
            Go Shopping
          </Button>
        </NextLink>
        <NextLink
          href='/gallery'
          passHref
          style={{
            width: '100%',
            margin: '0',
          }}
        >
          <Button color='black' minW={['full', '241px']} variant='outline' size={['sm', 'md']}>
            Interior Designer
          </Button>
        </NextLink>
      </Stack>
    </Stack>
  </Flex>
)

export default Hero
