import { Box, Flex, Heading, SkeletonCircle, SkeletonText, Stack, useToast } from '@chakra-ui/react'
import { GetStaticPaths, GetStaticProps } from 'next'
import { StaticImageData } from 'next/legacy/image'
import React from 'react'
import ArticleCardDetail from '~/components/Article/ArticleCardDetail'
import { ARTICLES } from '~/data/article'


type TArticle = {
  id: number
  title: string
  image: StaticImageData
  imageAlt: string
  description: string
}

type Props = {
  item?: TArticle
  errors?: string
}

const ArticleDetail = ({ item, errors }: Props) => {
  const toast = useToast()

  if (errors) {
    return toast({
      title: 'Not found article',
      description: errors,
      status: 'error',
      duration: 9000,
      isClosable: true,
    })
  }

  if (!item) {
    return (
      <Box w='full' padding='6' boxShadow='lg' bg='white'>
        <SkeletonCircle size='10' />
        <SkeletonText mt='4' noOfLines={4} spacing='4' skeletonHeight='2' />
      </Box>
    )
  }

  return (
    <Flex w='full' flexDir='column' p={['30px 20px', '50px 100px', '50px 100px']}>
      <Stack
        flexDir='row'
        justifyContent='flex-start'
        alignItems='center'
        pb={['30px', '50px', '50px']}
      >
        <Heading as='h3' variant='large' fontWeight='extraBold'>
          Article
        </Heading>
      </Stack>

      <ArticleCardDetail item={item} />
    </Flex>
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
  try {
    const id = params?.id
    const item = ARTICLES.find((article) => article.id === Number(id))
    // By returning { props: item }, the StaticPropsDetail component
    // will receive `item` as a prop at build time
    return { props: { item } }
  } catch (err: any) {
    return { props: { errors: err.message } }
  }
}
