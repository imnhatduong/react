// Libs
import { Flex, Heading, SimpleGrid, Stack } from '@chakra-ui/react'
import React, { Fragment } from 'react'

// Data
import { CATEGORIES } from '~/data/category'

// Components
import CategoryCardDetail from '~/components/Category/CategoryCardDetail'

const CategoryDetail = () => (
  <Flex w='full' flexDir='column' p={['25px 20px', '50px 100px', '50px 100px']}>
    <Stack
      flexDir='row'
      justifyContent='flex-start'
      alignItems='center'
      mb={['20px', '50px', '50px']}
    >
      <Heading as='h3' variant='large' fontWeight='extraBold'>
        Category
      </Heading>
    </Stack>
    <SimpleGrid w='full' columns={[2, 3, 3]} spacingY={['20px', '50px', '50px']} spacingX='20px'>
      {Object.values(CATEGORIES).map((category) =>
        Object.values(category).map((item) => (
          <Fragment key={item.NAME}>
            <CategoryCardDetail
              srcImage={item.BG_IMAGE}
              imageAlt={item.IMAGE_ALT}
              name={item.NAME}
              pathLink='/'
            />
          </Fragment>
        )),
      )}
    </SimpleGrid>
  </Flex>
)

export default CategoryDetail
