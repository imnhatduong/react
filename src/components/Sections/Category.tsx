// Libs
import React from 'react'
import { Flex } from '@chakra-ui/react'

// Data
import { CATEGORIES } from '~/data/category'

// Components
import CategoryCard from '~/components/Category/CategoryCard'

const Category = () => (
  <Flex w='full' flexDir={['column', 'row', 'row']} py={['25px', '50px', '50px']}>
    <CategoryCard
      srcImage={CATEGORIES.CHAIR.OFFICE.BG_IMAGE}
      imageAlt={CATEGORIES.CHAIR.OFFICE.IMAGE_ALT}
      name={CATEGORIES.CHAIR.OFFICE.NAME}
      pathLink='/'
    />
    <CategoryCard
      srcImage={CATEGORIES.DEST.OFFICE.BG_IMAGE}
      imageAlt={CATEGORIES.DEST.OFFICE.IMAGE_ALT}
      name={CATEGORIES.DEST.OFFICE.NAME}
      pathLink='/'
    />
  </Flex>
)

export default Category
