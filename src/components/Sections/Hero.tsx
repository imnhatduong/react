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
    height={['629px', '780px', '780px']}
    flexDir={['column', 'row', 'row']}
    position='relative'
    mb='25px'
  >
    <Stack
      w='full'
      position='absolute'
      height={['250px', '650px', '650px']}
      width={['full', '50%', '50%']}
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
      height={['379px', '738px', '738px']}
      width={['full', '978px', '978px']}
      flexDir='column'
      p='20px'
      mt={['250px', '0', '0']}
      ml={['0', '462px', '462px']}
      pl={['20px', '340px', '340px']}
      pr={['20px', '100px', '100px']}
      pt={['20px', '130px', '130px']}
      bgColor='blue.50'
      zIndex='1'
    />
    <Stack
      w='full'
      position='absolute'
      height={['379px', '738px', '738px']}
      width={['full', '978px', '978px']}
      flexDir='column'
      p='20px'
      mt={['250px', '0', '0']}
      ml={['0', '462px', '462px']}
      pl={['20px', '340px', '340px']}
      pr={['20px', '100px', '100px']}
      pt={['20px', '130px', '130px']}
      bgColor='transparent'
      zIndex='3'
    >
      <Heading
        fontSize={['lg', '2xl', '2xl']}
        lineHeight={['30px', '68px', '68px']}
        fontWeight='extraBold'
        w='full'
      >
        Crafting Better Experience For Your Family
      </Heading>
      <Text
        style={{
          margin: '0',
        }}
        pt={['15px', '25px', '25px']}
        pb={['5px', '20px', '20px']}
        fontSize={['sm', 'md', 'md']}
        fontWeight='light'
      >
        We are the best furniture platform. We are already working on thousands of future home
        projects. Trust us, you will surely be satisfied
      </Text>
      <Stack
        style={{
          margin: '0',
        }}
        w='full'
        flexDir={['column', 'row', 'row']}
        maxW={['full', '454px', '454px']}
        fontSize='sm'
        fontWeight='regular'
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
            borderRadius='10px'
            width='full'
            maxW={['full', '193px', '193px']}
            variant='outline'
            bgColor='black'
            height={['52px', '60px', '60px']}
            fontSize={['sm', 'md', 'md']}
            padding='0'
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
          <Button
            color='black'
            borderRadius='10px'
            width='full'
            minW={['full', '241px', '241px']}
            variant='outline'
            colorScheme='white'
            height={['52px', '60px', '60px']}
            fontSize={['sm', 'md', 'md']}
            padding='0'
          >
            Interior Designer
          </Button>
        </NextLink>
      </Stack>
    </Stack>
  </Flex>
)

export default Hero
