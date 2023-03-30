// Libs
import React, { ReactNode } from 'react'

// Layouts
import Footer from '~/Layouts/Footer'
import Header from '~/Layouts/Header'

type LayoutProps = {
  children: ReactNode
}

const Layout = ({ children }: LayoutProps) => (
  <>
    <Header />
    {children}
    <Footer />
  </>
)

export default Layout
