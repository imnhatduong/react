// Libs
import React from 'react'
import { NextPage } from 'next'

// Layouts
import MainLayout from '~/Layouts/MainLayout'

// Components
import Hero from '~/components/Sections/Hero'
import Article from '~/components/Sections/Article'
import ListArticles from '~/components/Sections/ListArticles'
import Category from '~/components/Sections/Category'
import CategoryDetail from '~/components/Sections/CategoryDetail'
import BestSellingProduct from '~/components/Sections/BestSellingProduct'
import Product from '~/components/Sections/Product'

const Home: NextPage = () => (
  <MainLayout title='Shop Bag' description='Furniture Marketplace Shop Bag'>
    <Hero />
    <BestSellingProduct />
    <Category />
    <Product />
    <CategoryDetail />
    <Article />
    <ListArticles />
  </MainLayout>
)

export default Home
