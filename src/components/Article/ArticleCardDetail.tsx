import { Flex, Heading, Text } from '@chakra-ui/react'
import React from 'react'
import { StaticImageData } from 'next/legacy/image'
import Image from '../Common/Image'

type TArticle = {
  id: number
  title: string
  image: StaticImageData
  imageAlt: string
  description: string
}

interface IProps {
  item: TArticle
}

const ArticleCardDetail = ({ item }: IProps) => (
  <Flex flexDir='column' w='full'>
    <Image
      alt={item.imageAlt}
      src={item.image}
      height={['150px', '400px', '400px']}
      variant='radius'
    />
    <Heading
      as='h4'
      fontSize={['2sm', 'xl', 'xl']}
      fontWeight='bold'
      py={['10px', '30px', '30px']}
      pt={['10px', '50px', '50px']}
    >
      {item.title}
    </Heading>
    <Text
      variant='medium'
      fontWeight='light'
      color='gray.500'
      lineHeight={['25px', '32px', '32px']}
    >
      {item.description}
    </Text>
  </Flex>
)

export default ArticleCardDetail
