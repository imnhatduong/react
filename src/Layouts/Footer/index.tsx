// Libs
import React from 'react'
import { Flex, HStack, SimpleGrid, Stack, Text } from '@chakra-ui/react'

// Components
import BagIcon from '~/components/Icons/BagIcon'
import List from '~/components/Common/List'
import BrandIcon from '~/components/Icons/BrandIcon'
import FacebookOutlineIcon from '~/components/Icons/FacebookOutlineIcon'
import TwitterOutlineIcon from '~/components/Icons/TwitterOutlineIcon'
import LikedInOutlineIcon from '~/components/Icons/LikedInOutlineIcon'

// Data
import { AboutUsList, CommunityList, ContactUsList, HelpAndSupportList } from '~/data/listData'

const Footer = () => (
  <Flex
    flexDir={{ base: 'column', md: 'row', lg: 'row' }}
    width='full'
    p={{ base: '30px 20px', md: '45px 100px', lg: '45px 100px' }}
    bgColor='black'
    color='white'
    flexWrap='wrap'
    fontSize={{ base: '14px', md: '16px', lg: '16px' }}
    fontWeight='400'
  >
    <Stack
      display='flex'
      flexDir={{ base: 'column', md: 'row', lg: 'row' }}
      // justifyContent='space-between'
      width='full'
    >
      <Stack>
        <HStack alignItems='end'>
          <BagIcon
            width={{ base: '25px', md: '33px', lg: '33px' }}
            height={{ base: '27px', md: '38px', lg: '38px' }}
            fill='white'
          />
          <BrandIcon
            width={{ base: '63px', md: '88px', lg: '88px' }}
            height={{ base: '15px', md: '20px', lg: '20px' }}
            viewBox='0 0 63 15'
            fill='white'
          />
        </HStack>
        <Text
          style={{ margin: 0 }}
          pt='25px'
          fontWeight='400'
          maxWidth={{ base: 'full', md: '313px', lg: '313px' }}
        >
          We are the best furniture platform. We are already working on thousands of future home
          projects. Trust us, you will surely be satisfied
        </Text>
      </Stack>
      <SimpleGrid
        style={{ margin: 0 }}
        columns={{ base: 2, md: 4, lg: 4 }}
        spacingX={{ base: '10px', md: '20px', lg: '25px' }}
        spacingY='20px'
        pt={{ base: '15px', md: '5px', lg: '5px' }}
        pl={{ base: '0px', md: '30px', lg: '120px' }}
      >
        <Stack>
          <Text
            pb={{ base: '15px', md: '30px', lg: '30px' }}
            fontSize={{ base: '16px', md: '18px', lg: '18px' }}
            fontWeight='800'
          >
            Community
          </Text>
          <List
            listProps={{
              fontSize: { base: '14px', md: '16px', lg: '16px' },
              spacing: { base: '10px', md: '15px', lg: '15px' },
              fontWeight: '400',
            }}
            items={CommunityList}
          />
        </Stack>
        <Stack>
          <Text
            pb={{ base: '15px', md: '30px', lg: '30px' }}
            fontSize={{ base: '16px', md: '18px', lg: '18px' }}
            fontWeight='800'
          >
            About Us
          </Text>
          <List
            listProps={{
              fontSize: { base: '14px', md: '16px', lg: '16px' },
              spacing: { base: '10px', md: '15px', lg: '15px' },
              fontWeight: '400',
            }}
            items={AboutUsList}
          />
        </Stack>
        <Stack>
          <Text
            pb={{ base: '15px', md: '30px', lg: '30px' }}
            fontSize={{ base: '16px', md: '18px', lg: '18px' }}
            fontWeight='800'
          >
            Help & Support
          </Text>
          <List
            listProps={{
              fontSize: { base: '14px', md: '16px', lg: '16px' },
              spacing: { base: '10px', md: '15px', lg: '15px' },
              fontWeight: '400',
            }}
            items={HelpAndSupportList}
          />
        </Stack>
        <Stack pl={{ base: '0px', md: '0px', lg: '35px' }}>
          <Text
            pb={{ base: '15px', md: '30px', lg: '30px' }}
            fontSize={{ base: '16px', md: '18px', lg: '18px' }}
            fontWeight='800'
          >
            Contact Us
          </Text>
          <List
            listProps={{
              fontSize: { base: '14px', md: '16px', lg: '16px' },
              spacing: { base: '10px', md: '15px', lg: '15px' },
              fontWeight: '400',
            }}
            items={ContactUsList}
          />
          <HStack style={{ margin: 0 }} pt='15px' spacing='15px'>
            <FacebookOutlineIcon width='20px' height='20px' viewBox='0 0 20 20' fill='white' />
            <TwitterOutlineIcon width='20px' height='20px' viewBox='0 0 20 20' fill='white' />
            <LikedInOutlineIcon width='20px' height='20px' viewBox='0 0 20 20' fill='white' />
          </HStack>
        </Stack>
      </SimpleGrid>
    </Stack>
    <Stack
      w='full'
      style={{ margin: 0 }}
      pt={{ base: '30px', md: '60px', lg: '60px' }}
      flexDir={{ base: 'column', md: 'row', lg: 'row' }}
      justifyContent='space-between'
      alignItems='flex-end'
    >
      <SimpleGrid
        width='full'
        display={['grid', 'grid', 'none', 'none']}
        columns={{ base: 2, md: 4, lg: 4 }}
        spacingX='10px'
        spacingY='20px'
      >
        <Text>Term of Service</Text>
        <Text>Sitemap</Text>
        <Text>Privacy Policy</Text>
        <Text>Partners & Affiliates</Text>
      </SimpleGrid>
      <Text
        style={{ margin: 0 }}
        pt={{ base: '30px', md: 0, lg: 0 }}
        w={{ base: 'full', md: 'auto', lg: 'auto' }}
      >
        2019 © Test - All right reserved
      </Text>
      <SimpleGrid
        display={['none', 'none', 'flex', 'flex']}
        columns={{ base: 2, md: 4, lg: 4 }}
        spacingX='35px'
        spacingY='20px'
      >
        <Text>Term of Service</Text>
        <Text>Privacy Policy</Text>
        <Text>Partners & Affiliates</Text>
        <Text>Sitemap</Text>
      </SimpleGrid>
    </Stack>
  </Flex>
)

export default Footer
