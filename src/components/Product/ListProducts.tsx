// Libs
import React, { Fragment, memo, useEffect, useState } from 'react'
import { SimpleGrid } from '@chakra-ui/react'
import { useRouter } from 'next/router'

// Components
import ProductCard from '~/components/Product/ProductCard'
import { QueryType } from '~/components/Product/FilterProduct'
import Loader from '~/components/Common/Loader'
import EmptyListProducts from '~/components/Product/EmptyListProducts'

// Types
import { TProducts } from '~/types/product'

// Helper
import { filterQuery } from '~/helper/query'

type ListProductsProps = {
  products: TProducts
}

const ListProducts = memo(({ products }: ListProductsProps): JSX.Element => {
  const [currentCategory, setCurrentCategory] = useState<string | string[] | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const {
    isReady,
    pathname,
    query: { search, category },
  } = useRouter() as QueryType

  useEffect(() => {
    if (!isReady) setIsLoading(true)

    const timeoutId = setTimeout(() => setIsLoading(false), 500)

    return () => clearTimeout(timeoutId)
  }, [isReady])

  useEffect(() => {
    if (pathname === '/product') setSearchQuery(search ?? '')
  }, [pathname, search])

  useEffect(() => {
    if (pathname === '/product') setCurrentCategory(category ?? null)
  }, [category, pathname])

  let filteredProducts = products.filter(
    (product) => product.category === currentCategory || !currentCategory,
  )

  if (searchQuery)
    filteredProducts = filteredProducts.filter((product) => filterQuery(product.name, searchQuery))

  const productsNotFound = filteredProducts.length === 0

  return (
    <SimpleGrid columns={[2, 3, 3]} spacingY={['20px', '50px']} spacingX='20px'>
      {(isLoading ? <Loader /> : productsNotFound) ? (
        <EmptyListProducts searchQuery={searchQuery} />
      ) : (
        filteredProducts.map((product) => (
          <Fragment key={product.id}>
            <ProductCard product={product} variant='medium' sizeImage='small' />
          </Fragment>
        ))
      )}
    </SimpleGrid>
  )
})

ListProducts.displayName = 'ListProducts'

export default ListProducts
