'use client'

import { Flex, Heading, Stack } from '@chakra-ui/react'
import type { TArticle } from '@matched-types/articles'
import React from 'react'
import ArticleCardDetail from '@components/Article/ArticleCardDetail'

type Props = {
  item: TArticle
}

const ArticleDetailPage = ({ item }: Props) => {
  return (
    <Flex w='full' flexDir='column' p={['30px 20px', '50px 100px']}>
      <Stack flexDir='row' justifyContent='flex-start' alignItems='center' pb={['30px', '50px']}>
        <Heading variant={['extraBoldMD', 'extraBoldXL']}>Article</Heading>
      </Stack>

      <ArticleCardDetail item={item} />
    </Flex>
  )
}

export default ArticleDetailPage
