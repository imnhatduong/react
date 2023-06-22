import { Box, Flex, Heading, SkeletonCircle, SkeletonText, Stack } from '@chakra-ui/react'
import { GetStaticPaths, GetStaticProps } from 'next'
import { StaticImageData } from 'next/legacy/image'
import React from 'react'
import ArticleCardDetail from '~/components/Article/ArticleCardDetail'
import { ARTICLES } from '~/data/article'
import MainLayout from '~/Layouts/MainLayout'

type TArticle = {
  id: number
  title: string
  image: StaticImageData
  imageAlt: string
  description: string
}

type Props = {
  item?: TArticle
}

const ArticleDetail = ({ item }: Props) => {
  if (!item) {
    return (
      <Box w='full' padding='6' boxShadow='lg' bg='white'>
        <SkeletonCircle size='10' />
        <SkeletonText mt='4' noOfLines={4} spacing='4' skeletonHeight='2' />
      </Box>
    )
  }

  return (
    <MainLayout title='Shop Bag | Gallery Details' description='You can see article details here'>
      <Flex w='full' flexDir='column' p={['30px 20px', '50px 100px', '50px 100px']}>
        <Stack
          flexDir='row'
          justifyContent='flex-start'
          alignItems='center'
          pb={['30px', '50px', '50px']}
        >
          <Heading variant={['extraBoldMD', 'extraBoldXL']}>Article</Heading>
        </Stack>

        <ArticleCardDetail item={item} />
      </Flex>
    </MainLayout>
  )
}

export default ArticleDetail

export const getStaticPaths: GetStaticPaths = async () => {
  // Get the paths want to pre-render based on article
  const paths = ARTICLES.map((item) => ({
    params: { id: item.id.toString() },
  }))

  // We'll pre-render only these paths at build time.
  // { fallback: false } means other routes should 404.
  return { paths, fallback: false }
}

// This function gets called at build time on server-side.
export const getStaticProps: GetStaticProps = async ({ params }) => {
  const id = params?.id
  const item = ARTICLES.find((article) => article.id === Number(id))
  // By returning { props: item }, the StaticPropsDetail component
  // will receive `item` as a prop at build time
  return { props: { item } }
}
