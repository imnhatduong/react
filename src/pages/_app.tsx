// Libs
import React from 'react'
import { AppProps } from 'next/app'
import { ChakraProvider } from '@chakra-ui/react'

// Styles
import ChakraTheme from '~/styles/chakra-theme'
import { APP_NAME } from '~/config'
import dynamic from 'next/dynamic'
import Loading from '~/components/Common/Loading'
import '~/styles/styles.css'

const Layout = dynamic(() => import('~/Layouts'), {
  loading: () => <Loading />,
})

const App = ({ Component, pageProps, ...appProps }: AppProps) => {
  const isLayoutNeeded = ['/auth/signin'].includes(appProps.router.pathname)

  return (
    <ChakraProvider theme={ChakraTheme}>
      {!isLayoutNeeded ? (
        <Layout title={APP_NAME}>
          <Component {...pageProps} />
        </Layout>
      ) : (
        <Component {...pageProps} />
      )}
    </ChakraProvider>
  )
}

export default App
