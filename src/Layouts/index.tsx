// Libs
import React, { ReactNode } from 'react'
import Head from 'next/head'
import { Flex } from '@chakra-ui/react'

// Layouts
import Footer from '~/Layouts/Footer'
import Meta from '~/components/Common/Meta'
import { Header } from './Header'

type Props = {
  children?: ReactNode
  title?: string
}

const Layout = ({ children, title = 'This is the default title' }: Props) => (
  <>
    <Head>
      <title>{title}</title>
      <Meta />
    </Head>
    <Flex
      bg='white'
      minHeight='100vh'
      maxWidth='1440px'
      flexDir='column'
      alignItems='center'
      margin='auto'
      justifyContent='space-between'
    >
      <Header />
      {children}
      <Footer />
    </Flex>
  </>
)

export default Layout
