'use client'

// Libs
import React, { Fragment } from 'react'
import { Container, Heading, SimpleGrid, Stack } from '@chakra-ui/react'

// Components
import ArticleCard from '@components/Article/ArticleCard'

// Data
import { ArticlesMock } from '@mock/dataMock'

const ListArticles = () => (
  <Container maxW='full' display='flex' flexDir='column' p={['50px 20px', '50px 100px']}>
    <Stack flexDir='row' justifyContent='flex-start' alignItems='center' mb={['20px', '50px']}>
      <Heading variant={['extraBoldMD', 'extraBoldXL']}>Articles</Heading>
    </Stack>
    <SimpleGrid columns={[1, 3, 3]} spacingY={['20px', '50px']} spacingX={['20px', '27px']}>
      {ArticlesMock.map((item) => (
        <Fragment key={item.id}>
          <ArticleCard item={item} pathLink={`/gallery/${item.id}`} />
        </Fragment>
      ))}
    </SimpleGrid>
  </Container>
)

export default ListArticles
