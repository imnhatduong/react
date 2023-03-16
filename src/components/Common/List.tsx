// Libs
import React, { Fragment, memo } from 'react'
import {
  List as ChakraList,
  ListItem as ChakraListItem,
  ListItemProps,
  ListProps,
} from '@chakra-ui/react'

type TList = {
  id: number
  name: string
}

interface IProps {
  items: TList[]
  listProps?: ListProps
  itemProps?: ListItemProps
}

const List = memo(({ items, listProps, itemProps }: IProps) => (
  <ChakraList {...listProps}>
    {items.map((list) => (
      <Fragment key={list.id}>
        <ChakraListItem {...itemProps}>{list.name}</ChakraListItem>
      </Fragment>
    ))}
  </ChakraList>
))

List.displayName = 'List'

export default List
