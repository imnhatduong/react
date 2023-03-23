/* eslint-disable indent */
import { Flex, Grid, GridItem, GridItemProps, Heading, Stack } from '@chakra-ui/react'
import React, { Fragment } from 'react'
import NextLink from 'next/link'
import { ARTICLES } from '~/data/article'
import Image from '~/components/Common/Image'
import { GetStaticProps } from 'next'
import { StaticImageData } from 'next/legacy/image'

interface IProps {
  allArticles: {
    id: number
    title: string
    image: StaticImageData
    imageAlt: string
    description: string
  }[]
}

// function helper render gird item props by index of array
const switcherGridItemProps = (index: number): GridItemProps => {
  switch (index) {
    case 0:
      return { rowSpan: [1, 2, 2], colSpan: [4, 1, 1] }
    case 1:
      return { rowSpan: 1, colSpan: [2, 3, 3] }
    case 2:
      return { rowSpan: [1, 2, 2], colSpan: 2 }
    case 3:
      return { colSpan: [4, 1, 1] }
    case 4:
      return { rowSpan: 1, colSpan: [2, 1, 1] }
    case 5:
      return { rowSpan: [1, 2, 2], colSpan: [2, 1, 1] }
    case 6:
      return { rowSpan: [1, 2, 2], colSpan: [4, 2, 2] }
    case 7:
      return { colSpan: [0, 1, 1] }
    case 8:
      return { rowSpan: [0, 2, 2], colSpan: [0, 2, 2] }
    case 9:
      return { rowSpan: [0, 2, 2], colSpan: [0, 1, 1] }
    case 10:
      return { rowSpan: [0, 2, 2], colSpan: [0, 1, 1] }
    case 11:
      return { rowSpan: [0, 1, 1], colSpan: [0, 2, 2] }
    default:
      return {}
  }
}

const Gallery = ({ allArticles }: IProps) => (
  <Flex w='full' flexDir='column' p={['10px 20px', '50px 100px', '50px 100px']} pt='30px'>
    <Stack
      flexDir='row'
      justifyContent='flex-start'
      alignItems='center'
      pb={['25px', '50px', '50px']}
    >
      <Heading as='h3' variant='large' fontWeight='extraBold'>
        Interior Designer
      </Heading>
    </Stack>
    <Grid
      h='100vh'
      templateRows={['repeat(5, 1fr)', 'repeat(7, 1fr)']}
      templateColumns={['repeat(4, 1fr)']}
      gap={['10px', '50px', '50px']}
    >
      {allArticles.map((item, index) => (
        <Fragment key={item.id}>
          <GridItem {...switcherGridItemProps(index)}>
            <NextLink href={`gallery/${item.id}`}>
              <Image alt={item.imageAlt} src={item.image} />
            </NextLink>
          </GridItem>
        </Fragment>
      ))}
    </Grid>
  </Flex>
)

export default Gallery

export const getStaticProps: GetStaticProps = async () => {
  const allArticles = ARTICLES
  return { props: { allArticles } }
}
