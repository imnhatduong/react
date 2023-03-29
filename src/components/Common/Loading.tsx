import { CircularProgress, Flex } from '@chakra-ui/react'
import React from 'react'

const Loading = () => (
  <Flex width='full' height='100vh' flexDir='column' alignItems='center' justifyContent='center'>
    <CircularProgress isIndeterminate color='black' size='200px' thickness='4px' />
  </Flex>
)

export default Loading
