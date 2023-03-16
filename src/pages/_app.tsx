// Libs
import React from 'react'
import { AppProps } from 'next/app'
import { ChakraProvider } from '@chakra-ui/react'

// Styles
import ChakraTheme from '~/styles/chakra-theme'
import { APP_NAME } from '~/config'
import dynamic from 'next/dynamic'
import Loading from '~/components/Common/Loading'

const Layout = dynamic(() => import('~/Layouts'), {
  loading: () => <Loading />,
})

const App = ({ Component, pageProps }: AppProps) => (
  <ChakraProvider theme={ChakraTheme}>
    <Layout title={APP_NAME}>
      <Component {...pageProps} />
    </Layout>
  </ChakraProvider>
)

export default App
