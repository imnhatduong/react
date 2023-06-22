// Libs
import React from 'react'
import { AppProps } from 'next/app'
import { ChakraProvider } from '@chakra-ui/react'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/router'

// Styles
import '~/styles/styles.css'
import ChakraTheme from '~/styles/chakra-theme'
import Head from '~/components/Common/Head'
import Loader from '~/components/Common/Loader'

const Layout = dynamic(() => import('~/Layouts/Layout'), {
  loading: () => <Loader />,
})

const App = ({ Component, pageProps, ...appProps }: AppProps) => {
  const { pathname } = useRouter()
  const isLayoutNeeded = ['/auth/signin'].includes(appProps.router.pathname)

  return (
    <>
      <Head />
      <ChakraProvider theme={ChakraTheme}>
        {!isLayoutNeeded ? (
          <Layout>
            <Component {...pageProps} key={pathname} />
          </Layout>
        ) : (
          <Component {...pageProps} key={pathname} />
        )}
      </ChakraProvider>
    </>
  )
}

export default App
