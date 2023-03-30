import { Box, Button, Text } from '@chakra-ui/react'
import NextLink from 'next/link'
import React from 'react'
import { UrlObject } from 'url'

type ItemButtonProps = {
  active: boolean
  href: UrlObject
  name: string | number
}

const ItemButton = ({ href, active, name }: ItemButtonProps) => (
  <Box w='full' pt='15px' pl='30px'>
    <NextLink href={href} passHref>
      <Button
        w='full'
        maxHeight='30px'
        variant='ghost'
        size={['sm', 'md']}
        fontWeight='Regular'
        style={{ margin: 0 }}
      >
        <Text size={['16', '20']} lineHeight='30px' color={`${active && 'gray.500'}`}>
          {name}
        </Text>
      </Button>
    </NextLink>
  </Box>
)

export default ItemButton
