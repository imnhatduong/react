import { Flex } from '@chakra-ui/react'
import Head from 'next/head'
import React, { ReactNode } from 'react'

type MainLayoutProps = {
  title: string
  url?: string
  description: string
  children: ReactNode
}

const MainLayout = ({ title, url, description, children }: MainLayoutProps): JSX.Element => {
  const siteTitle = title
  const siteDescription = description

  return (
    <main>
      <Head>
        <title>{siteTitle}</title>
        <meta name='og:title' content={siteTitle} />
        <meta name='description' content={siteDescription} />
        <meta name='og:description' content={siteDescription} />
        <meta name='og:url' content={`${url ?? ''}`} />
      </Head>
      <Flex
        bg='white'
        maxWidth='1440px'
        flexDir='column'
        alignItems='center'
        margin='auto'
        justifyContent='space-between'
        minHeight='100vh'
      >
        {children}
      </Flex>
    </main>
  )
}

export default MainLayout
