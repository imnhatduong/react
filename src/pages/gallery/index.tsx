import { Flex, Grid, GridItem, Heading, Stack } from '@chakra-ui/react'
import React, { Fragment } from 'react'
import NextLink from 'next/link'
import { ARTICLES } from '~/data/article'
import Image from '~/components/Common/Image'
import { GetStaticProps } from 'next'
import { StaticImageData } from 'next/legacy/image'
import MainLayout from '~/Layouts/MainLayout'
import { switcherGridItemProps } from '~/helper/gridGallery'

interface IProps {
  articles: {
    id: number
    title: string
    image: StaticImageData
    imageAlt: string
    description: string
  }[]
}

const GalleryPage = ({ articles }: IProps) => (
  <MainLayout title='Shop Bag | Gallery' description='You can find furniture design articles here'>
    <Flex w='full' flexDir='column' p={['10px 20px', '50px 100px', '50px 100px']} pt='30px'>
      <Stack
        flexDir='row'
        justifyContent='flex-start'
        alignItems='center'
        pb={['25px', '50px', '50px']}
      >
        <Heading variant={['extraBoldMD', 'extraBoldXL']}>Interior Designer</Heading>
      </Stack>
      <Grid
        h='100vh'
        templateRows={['repeat(5, 1fr)', 'repeat(7, 1fr)']}
        templateColumns={['repeat(4, 1fr)']}
        gap={['10px', '50px', '50px']}
      >
        {articles.map((item, index) => (
          <Fragment key={item.id}>
            {/** function helper render gird item props by index of array */}
            <GridItem {...switcherGridItemProps(index)}>
              <NextLink href={`gallery/${item.id}`}>
                <Image alt={item.imageAlt} src={item.image} />
              </NextLink>
            </GridItem>
          </Fragment>
        ))}
      </Grid>
    </Flex>
  </MainLayout>
)

export default GalleryPage

export const getStaticProps: GetStaticProps = async () => {
  const articles = ARTICLES
  return { props: { articles } }
}
