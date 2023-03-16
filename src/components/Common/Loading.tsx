import { Flex, Spinner } from '@chakra-ui/react'
import React from 'react'

const Loading = () => (
  <Flex width='full' display='flex' alignItems='center' justifyContent='center'>
    <Spinner thickness='4px' speed='1s' emptyColor='gray.200' color='blue.500' size='xl' />
  </Flex>
)

export default Loading
