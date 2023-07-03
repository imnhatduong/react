'use client'

import React from 'react'
import MatchedProvider from '@components/Provider/MatchedProvider'

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang='en'>
      <body>
        <MatchedProvider>{children}</MatchedProvider>
      </body>
    </html>
  )
}

export default RootLayout
