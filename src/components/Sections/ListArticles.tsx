// Libs
import React, { Fragment } from 'react'
import { Flex, Heading, SimpleGrid, Stack } from '@chakra-ui/react'

// Components
import ArticleCard from '~/components/Article/ArticleCard'

// Data
import { ARTICLES } from '~/data/article'

const ListArticles = () => (
  <Flex w='full' flexDir='column' p={['50px 20px', '50px 100px', '50px 100px']}>
    <Stack
      flexDir='row'
      justifyContent='flex-start'
      alignItems='center'
      mb={['20px', '50px', '50px']}
    >
      <Heading as='h3' variant='large' fontWeight='extraBold'>
        Articles
      </Heading>
    </Stack>
    <SimpleGrid
      columns={[1, 3, 3]}
      spacingY={['20px', '50px', '50px']}
      spacingX={['20px', '27px', '27px']}
    >
      {ARTICLES.map((item) => (
        <Fragment key={item.id}>
          <ArticleCard item={item} pathLink={`/gallery/${item.id}`} />
        </Fragment>
      ))}
    </SimpleGrid>
  </Flex>
)

export default ListArticles
