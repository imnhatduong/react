import { Box, Button, Text } from '@chakra-ui/react'
import NextLink from 'next/link'
import React from 'react'

type CategoryLinkProps = {
  search: string | undefined
  category: string | undefined
  currentCategory: string | null
  categoryName: string | number
  categoryValue: string | number
}

const ItemButton = ({
  search,
  category,
  currentCategory,
  categoryName,
  categoryValue,
}: CategoryLinkProps) => {
  const isActive = categoryValue === 'All' ? !category : category === categoryValue

  return (
    <Box w='full' pt='15px' pl='30px'>
      <NextLink
        href={{
          pathname: '/product',
          query: {
            ...(search && { search }),
            ...(categoryValue !== 'All' && { category: categoryValue }),
          },
        }}
      >
        <Button
          w='full'
          maxHeight='30px'
          variant='ghost'
          size={['sm', 'md']}
          fontWeight='Regular'
          style={{ margin: 0 }}
        >
          <Text
            size={['16', '20']}
            lineHeight='30px'
            color={`${currentCategory && isActive && 'gray.500'}`}
          >
            {categoryName}
          </Text>
        </Button>
      </NextLink>
    </Box>
  )
}

export default ItemButton
