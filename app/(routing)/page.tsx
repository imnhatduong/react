import dynamic from 'next/dynamic'

import type { Metadata } from 'next'
import { BASE_URL } from '@constants/endPoints'
import { PAGE_URL } from '@constants/routes'

const HomePage = dynamic(() => import('./HomePage'))

export const metadata: Metadata = {
  title: 'Shop Bag',
  description: 'Furniture Marketplace Shop Bag',
  keywords: ['shop bag', 'nextjs', 'furniture marketplace'],
  viewport: 'width=device-width, initial-scale=1',
  icons: { icon: '/favicon.ico' },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    url: `${BASE_URL}${PAGE_URL.HOME.URL}`,
    title: 'Shop Bag',
    description: 'Furniture Marketplace Shop Bag',
    siteName: 'Shop Bag',
  },
  twitter: {
    title: 'Shop Bag',
    description: 'Furniture Marketplace Shop Bag',
    card: 'summary',
  },
}

const Home = () => {
  return <HomePage />
}

export default Home
