// Libs
import React, { Fragment, memo } from 'react'
import { List as ChakraList, ListItem as ChakraListItem } from '@chakra-ui/react'

type TList = {
  id: number
  name: string
}

interface IProps {
  items: TList[]
}

const List = memo(({ items }: IProps) => (
  <ChakraList>
    {items.map((list) => (
      <Fragment key={list.id}>
        <ChakraListItem>{list.name}</ChakraListItem>
      </Fragment>
    ))}
  </ChakraList>
))

List.displayName = 'List'

export default List
