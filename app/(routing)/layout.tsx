'use client'

import React from 'react'
import MatchedProvider from '@components/Provider/MatchedProvider'
import Header from '@components/Header/Header'

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang='en'>
      <body>
        <MatchedProvider>
          <Header />
          {children}
        </MatchedProvider>
      </body>
    </html>
  )
}

export default RootLayout
