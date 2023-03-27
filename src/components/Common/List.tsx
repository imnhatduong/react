// Libs
import React, { Fragment, memo } from 'react'
import { List as ChakraList, ListItem as ChakraListItem, Text } from '@chakra-ui/react'

type TList = {
  id: number
  name: string
}

interface IProps {
  items: TList[]
}

const List = memo(({ items }: IProps) => (
  <ChakraList spacing={['10px', '15px']}>
    {items.map((list) => (
      <Fragment key={list.id}>
        <ChakraListItem>
          <Text size={['14px', '16px']}>{list.name}</Text>
        </ChakraListItem>
      </Fragment>
    ))}
  </ChakraList>
))

List.displayName = 'List'

export default List
