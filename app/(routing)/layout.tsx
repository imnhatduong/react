'use client'

import StyleProvider from '@components/Provider/StyleProvider'
import React from 'react'

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang='en'>
      <body>
        <StyleProvider>{children}</StyleProvider>
      </body>
    </html>
  )
}

export default RootLayout
