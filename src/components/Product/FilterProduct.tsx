import { FormControl, FormLabel, Stack } from '@chakra-ui/react'
import { useRouter } from 'next/router'
import React from 'react'
import { CATEGORIES } from '~/data/category'
import { colorOptions } from '~/data/options'
import Dropdown from '../Dropdown/Dropdown'

export const ratingOptions = [
  { id: 1, value: 1, label: '1 Star Up' },
  { id: 2, value: 2, label: '2 Star Up' },
  { id: 3, value: 3, label: '3 Star Up' },
  { id: 4, value: 4, label: '4 Star Up' },
  { id: 5, value: 5, label: '5 Star' },
]

type TOption = {
  id: number
  label: string
  value: string | number
}

const convertCategoryOption = (obj: Object): TOption[] =>
  Object.entries(obj).map(([item, itemValue], itemIndex) => ({
    id: itemIndex + 1,
    label: item,
    value: itemValue.NAME,
  }))

const categoryOptions = Object.entries(CATEGORIES).map(([key], index) => {
  const chairOption = convertCategoryOption(CATEGORIES.CHAIR)
  const destOption = convertCategoryOption(CATEGORIES.DEST)
  const bedOption = convertCategoryOption(CATEGORIES.BEST)
  const carpetOption = convertCategoryOption(CATEGORIES.CARPET)
  const sofaOption = convertCategoryOption(CATEGORIES.SOFA)
  const cupboardOption = convertCategoryOption(CATEGORIES.CUPBOARD)

  return {
    id: index + 1,
    label: key,
    value: [chairOption, destOption, bedOption, carpetOption, sofaOption, cupboardOption],
  }
})

export const priceOptions = [
  { id: 1, value: 1, label: 'Maximum Price' },
  { id: 2, value: 2, label: 'Minimum Price' },
]

export type QueryType = {
  isReady: boolean
  pathname: string
  query: {
    [queryName: string]: string | undefined
  }
}

const FilterProduct = (): JSX.Element => {
  const {
    isReady,
    pathname,
    query: { search, category },
  } = useRouter() as QueryType

  return (
    <Stack style={{ margin: 0 }} w='full'>
      <FormControl w='full'>
        <FormLabel style={{ margin: 0 }}>Filter</FormLabel>

        <Dropdown
          name='Color'
          items={colorOptions}
          type='checkBox'
          search={search}
          selectedCategory={category}
        />
        <Dropdown
          name='Rating'
          items={ratingOptions}
          type='checkBox'
          search={search}
          selectedCategory={category}
        />
        <Dropdown
          name='Price'
          items={priceOptions}
          type='input'
          search={search}
          selectedCategory={category}
        />
        <Dropdown
          name='Category'
          nestedItems={categoryOptions}
          type='button'
          search={search}
          selectedCategory={category}
        />
      </FormControl>
    </Stack>
  )
}

export default FilterProduct
