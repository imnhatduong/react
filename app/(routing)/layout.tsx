'use client'

import dynamic from 'next/dynamic'
import React from 'react'
import LoadingIndicator from '@components/Common/LoadingIndicator'

const MatchedProvider = dynamic(() => import('@components/Provider/MatchedProvider'), {
  loading: () => <LoadingIndicator size='lg' />,
})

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
