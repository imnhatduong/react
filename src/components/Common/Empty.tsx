import { Flex, Heading, Text } from '@chakra-ui/react'
import React, { memo } from 'react'

type EmptyProps = {
  searchQuery: string
}

const Empty = memo(
  ({ searchQuery }: EmptyProps): JSX.Element => (
    <Flex width='full' flexDir='column' alignItems='flex-start' justifyContent='center'>
      <Heading>No products found with {searchQuery}</Heading>
      <Text>Please try a different search term or category.</Text>
    </Flex>
  ),
)

Empty.displayName = 'Empty'

export default Empty
