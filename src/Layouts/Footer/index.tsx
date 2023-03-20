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
    flexDir={['column', 'row', 'row']}
    width='full'
    p={['30px 20px', '45px 100px', '45px 100px']}
    bgColor='black'
    color='white'
    flexWrap='wrap'
    fontSize={['14px', '16px', '16px']}
    fontWeight='400'
  >
    <Stack
      display='flex'
      flexDir={['column', 'row', 'row']}
      // justifyContent='space-between'
      width='full'
    >
      <Stack>
        <HStack alignItems='end'>
          <BagIcon
            width={['25px', '33px', '33px']}
            height={['27px', '38px', '38px']}
            fill='white'
          />
          <BrandIcon
            width={['63px', '88px', '88px']}
            height={['15px', '20px', '20px']}
            viewBox='0 0 63 15'
            fill='white'
          />
        </HStack>
        <Text
          style={{ margin: 0 }}
          pt='25px'
          fontWeight='400'
          maxWidth={['full', '313px', '313px']}
        >
          We are the best furniture platform. We are already working on thousands of future home
          projects. Trust us, you will surely be satisfied
        </Text>
      </Stack>
      <SimpleGrid
        style={{ margin: 0 }}
        columns={[2, 4, 4]}
        spacingX={['10px', '20px', '25px']}
        spacingY='20px'
        pt={['15px', '5px', '5px']}
        pl={['0px', '30px', '120px']}
      >
        <Stack>
          <Text pb={['15px', '30px', '30px']} fontSize={['16px', '18px', '18px']} fontWeight='800'>
            Community
          </Text>
          <List
            listProps={{
              fontSize: ['14px', '16px', '16px'],
              spacing: ['10px', '15px', '15px'],
              fontWeight: '400',
            }}
            items={CommunityList}
          />
        </Stack>
        <Stack>
          <Text pb={['15px', '30px', '30px']} fontSize={['16px', '18px', '18px']} fontWeight='800'>
            About Us
          </Text>
          <List
            listProps={{
              fontSize: ['14px', '16px', '16px'],
              spacing: ['10px', '15px', '15px'],
              fontWeight: '400',
            }}
            items={AboutUsList}
          />
        </Stack>
        <Stack>
          <Text pb={['15px', '30px', '30px']} fontSize={['16px', '18px', '18px']} fontWeight='800'>
            Help & Support
          </Text>
          <List
            listProps={{
              fontSize: ['14px', '16px', '16px'],
              spacing: ['10px', '15px', '15px'],
              fontWeight: '400',
            }}
            items={HelpAndSupportList}
          />
        </Stack>
        <Stack pl={['0px', '0px', '35px']}>
          <Text pb={['15px', '30px', '30px']} fontSize={['16px', '18px', '18px']} fontWeight='800'>
            Contact Us
          </Text>
          <List
            listProps={{
              fontSize: ['14px', '16px', '16px'],
              spacing: ['10px', '15px', '15px'],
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
      pt={['30px', '60px', '60px']}
      flexDir={['column', 'row', 'row']}
      justifyContent='space-between'
      alignItems='flex-end'
    >
      <SimpleGrid
        width='full'
        display={['grid', 'grid', 'none', 'none']}
        columns={[2, 4, 4]}
        spacingX='10px'
        spacingY='20px'
      >
        <Text>Term of Service</Text>
        <Text>Sitemap</Text>
        <Text>Privacy Policy</Text>
        <Text>Partners & Affiliates</Text>
      </SimpleGrid>
      <Text style={{ margin: 0 }} pt={['30px', 0, 0]} w={['full', 'auto', 'auto']}>
        2019 © Test - All right reserved
      </Text>
      <SimpleGrid
        display={['none', 'none', 'flex', 'flex']}
        columns={[2, 4, 4]}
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
