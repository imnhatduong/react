// Libs
import React from 'react'
import {
  Box,
  Button,
  Card as ChakraCard,
  CardBody,
  CardHeader,
  Heading,
  Text,
  VStack,
} from '@chakra-ui/react'
import Image, { StaticImageData } from 'next/legacy/image'
import NextLink from 'next/link'

// Components
import ArrowForwardIcon from '~/components/Icons/ArrowForwardIcon'

type TArticle = {
  id: number
  title: string
  image: StaticImageData
  imageAlt: string
  description: string
}

interface IProps {
  item: TArticle
  pathLink?: string
  nameLink?: string
}

const ArticleCard = ({ item, pathLink, nameLink }: IProps) => (
  <ChakraCard boxShadow='none'>
    <CardHeader p={0} flexDir='row'>
      <Box
        overflow='hidden'
        borderRadius='5px'
        w='full'
        height={['150px', '250px', '250px']}
        position='relative'
      >
        <Image alt={item.imageAlt} src={item.image} sizes='100vw' layout='fill' priority />
      </Box>
    </CardHeader>
    <CardBody p='15px 0 5px 0'>
      <VStack style={{ margin: 0 }} w='full' alignItems='flex-start'>
        <Heading as='h4' fontSize={['2sm', 'lg', 'lg']} fontWeight='bold'>
          {item.title}
        </Heading>
        <Text variant='small' fontWeight='light' noOfLines={2} color='gray.500'>
          {item.description}
        </Text>
        {pathLink && (
          <NextLink href={pathLink} passHref>
            <Button
              rightIcon={
                <ArrowForwardIcon
                  width={['16px', '20px', '20px']}
                  height={['16px', '20px', '20px']}
                  viewBox='0 0 14 10'
                  fill='black'
                  ml='10px'
                />
              }
              p={0}
              pt='15px'
              colorScheme='white'
              variant='ghost'
              fontSize={['sm', 'md', 'md']}
              fontWeight='regular'
            >
              {nameLink || 'Read More'}
            </Button>
          </NextLink>
        )}
      </VStack>
    </CardBody>
  </ChakraCard>
)

export default ArticleCard
