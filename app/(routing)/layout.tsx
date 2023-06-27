'use client'

import MatchedProvider from '@components/Provider/MatchedProvider'
import React from 'react'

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
