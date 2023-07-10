import { BASE_URL } from '@constants/endPoints'
import { PAGE_URL } from '@constants/routes'
import type { Metadata } from 'next'
import dynamic from 'next/dynamic'

const WishListPage = dynamic(() => import('./WishListPage'))

export const metadata: Metadata = {
  title: 'Shop Bag | Products Wishlist',
  description: 'You can see wishlist products here',
  keywords: ['wishlist', 'shop bag', 'nextjs', 'furniture marketplace'],
  viewport: 'width=device-width, initial-scale=1',
  icons: { icon: '/favicon.ico' },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    url: `${BASE_URL}${PAGE_URL.WISHLIST.URL}`,
    title: 'Shop Bag | Products Wishlist',
    description: 'You can see wishlist products here',
    siteName: 'WishList',
  },
  twitter: {
    title: 'Shop Bag | Products Wishlist',
    description: 'You can see wishlist products here',
    card: 'summary',
  },
}

const WishList = () => {
  return <WishListPage />
}

export default WishList
