// Libs
import React from 'react'

// Components
import Hero from '~/components/Sections/Hero'
import Article from '~/components/Sections/Article'
import ListArticles from '~/components/Sections/ListArticles'
import Category from '~/components/Sections/Category'
import CategoryDetail from '~/components/Sections/CategoryDetail'
import BestSellingProduct from '~/components/Sections/BestSellingProduct'
import Product from '~/components/Sections/Product'

const Main = () => (
  <>
    <Hero />
    <BestSellingProduct />
    <Category />
    <Product />
    <CategoryDetail />
    <Article />
    <ListArticles />
  </>
)

export default Main
