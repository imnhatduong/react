// Libs
import React from 'react'
import { Flex, HStack, SimpleGrid, Stack, Text } from '@chakra-ui/react'

// Components
import BagIcon from '~/components/Icons/BagIcon'
import List from '~/components/Common/List'

// Data
import { AboutUsList, CommunityList, ContactUsList, HelpAndSupportList } from '~/data/listData'
import BrandIcon from '~/components/Icons/BrandIcon'
import FacebookOutlineIcon from '~/components/Icons/FacebookOutlineIcon'
import TwitterOutlineIcon from '~/components/Icons/TwitterOutlineIcon'
import LikedInOutlineIcon from '~/components/Icons/LikedInOutlineIcon'

const Footer = () => (
  <Flex flexDir='column' width='full' p='30px 20px' bgColor='black' color='white'>
    <Stack>
      <HStack alignItems='end' pt='5px'>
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
      <Text>
        We are the best furniture platform. We are already working on thousands of future home
        projects. Trust us, you will surely be satisfied
      </Text>
    </Stack>
    <SimpleGrid columns={2} spacingX='10px' spacingY='20px'>
      <Stack>
        <Text fontWeight='extrabold'>Community</Text>
        <List items={CommunityList} />
      </Stack>
      <Stack>
        <Text fontWeight='extrabold'>About Us</Text>
        <List items={AboutUsList} />
      </Stack>
      <Stack>
        <Text fontWeight='extrabold'>Help & Support</Text>
        <List items={HelpAndSupportList} />
      </Stack>
      <Stack>
        <Text fontWeight='extrabold'>Contact Us</Text>
        <List items={ContactUsList} />
        <HStack>
          <FacebookOutlineIcon width='20px' height='20px' viewBox='0 0 20 20' fill='white' />
          <TwitterOutlineIcon width='20px' height='20px' viewBox='0 0 20 20' fill='white' />
          <LikedInOutlineIcon width='20px' height='20px' viewBox='0 0 20 20' fill='white' />
        </HStack>
      </Stack>
    </SimpleGrid>
    <Stack>
      <SimpleGrid columns={2} spacingX='10px' spacingY='20px'>
        <Text>Term of Service</Text>
        <Text>Sitemap</Text>
        <Text>Privacy Policy</Text>
        <Text>Partners & Affiliates</Text>
      </SimpleGrid>
      <Text>2019 © Test - All right reserved</Text>
    </Stack>
  </Flex>
)

export default Footer
