// Libs
import React from 'react'
import { Box, Flex, HStack, SimpleGrid, Stack, Text } from '@chakra-ui/react'

// Components
import BagIcon from '~/components/Icons/BagIcon'
import List from '~/components/Common/List'
import BrandIcon from '~/components/Icons/BrandIcon'
import FacebookOutlineIcon from '~/components/Icons/FacebookOutlineIcon'
import TwitterOutlineIcon from '~/components/Icons/TwitterOutlineIcon'
import LikedInOutlineIcon from '~/components/Icons/LikedInOutlineIcon'

// Data
import { AboutUsLinks, CommunityLinks, ContactUsLinks, HelpAndSupportLinks } from '~/data/links'

const Footer = () => (
  <Flex
    flexDir={['column', 'row', 'row']}
    width='full'
    p={['30px 20px', '45px 100px', '45px 100px']}
    bgColor='black'
    color='white'
    flexWrap='wrap'
    fontWeight='light'
  >
    <Stack
      display='flex'
      flexDir={['column', 'row']}
      // justifyContent='space-between'
      width='full'
      justifyContent='space-between'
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
        <Text pt='25px' size={['14', '16']} maxWidth={['full', '313px', '313px']}>
          We are the best furniture platform. We are already working on thousands of future home
          projects. Trust us, you will surely be satisfied
        </Text>
      </Stack>
      <SimpleGrid
        style={{ margin: 0 }}
        columns={[2, 4]}
        spacingX={['10px', 0]}
        spacingY='20px'
        pt={['15px', '5px']}
        w={['full', '68%']}
        justifyItems={['end', 'end']}
      >
        <Stack w='full'>
          <Text pb={['15px', '30px']} size={['16', '18']} variant='large'>
            Community
          </Text>
          <List items={CommunityLinks} />
        </Stack>
        <Stack w='full'>
          <Text pb={['15px', '30px']} size={['16', '18']} variant='large'>
            About Us
          </Text>
          <List items={AboutUsLinks} />
        </Stack>
        <Stack w='full'>
          <Text pb={['15px', '30px']} size={['16', '18']} variant='large'>
            Help & Support
          </Text>
          <List items={HelpAndSupportLinks} />
        </Stack>
        <Stack w='full'>
          <Box pl={[0, '55px']}>
            <Text pb={['15px', '30px']} size={['16', '18']} variant='large'>
              Contact Us
            </Text>
            <List items={ContactUsLinks} />
            <HStack style={{ margin: 0 }} pt='15px' spacing='15px'>
              <FacebookOutlineIcon width='20px' height='20px' viewBox='0 0 20 20' fill='white' />
              <TwitterOutlineIcon width='20px' height='20px' viewBox='0 0 20 20' fill='white' />
              <LikedInOutlineIcon width='20px' height='20px' viewBox='0 0 20 20' fill='white' />
            </HStack>
          </Box>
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
        <Text size={['14', '16']}>Term of Service</Text>
        <Text size={['14', '16']}>Sitemap</Text>
        <Text size={['14', '16']}>Privacy Policy</Text>
        <Text size={['14', '16']}>Partners & Affiliates</Text>
      </SimpleGrid>
      <Text size={['14', '16']} pt={['30px', 0, 0]} w={['full', 'auto', 'auto']}>
        2019 © Test - All right reserved
      </Text>
      <SimpleGrid
        display={['none', 'none', 'flex', 'flex']}
        columns={[2, 4, 4]}
        spacingX='35px'
        spacingY='20px'
      >
        <Text size={['14', '16']}>Term of Service</Text>
        <Text size={['14', '16']}>Privacy Policy</Text>
        <Text size={['14', '16']}>Partners & Affiliates</Text>
        <Text size={['14', '16']}>Sitemap</Text>
      </SimpleGrid>
    </Stack>
  </Flex>
)

export default Footer
