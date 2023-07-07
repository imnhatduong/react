import { BASE_URL, PRODUCTS_ENDPOINT } from '@constants/endPoints'
import { PAGE_URL } from '@constants/routes'
import type { TProducts } from '@matched-types/product'
import { fetcherInstance } from '@services/requests'
import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import { notFound } from 'next/navigation'

const ProductPage = dynamic(() => import('./ProductPage'))

export const metadata: Metadata = {
  title: 'Shop Bag | Products',
  description: 'You can find everything about furniture product here',
  keywords: ['product', 'shop bag', 'nextjs', 'furniture marketplace'],
  viewport: 'width=device-width, initial-scale=1',
  icons: { icon: '/favicon.ico' },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    url: `${BASE_URL}${PAGE_URL.PRODUCT.URL}`,
    title: 'Shop Bag | Products',
    description: 'You can find everything about furniture product here',
    siteName: 'Products',
  },
  twitter: {
    title: 'Shop Bag | Products',
    description: 'You can find everything about furniture product here',
    card: 'summary',
  },
}

async function getProducts() {
  const products: TProducts = await fetcherInstance({
    endpoint: PRODUCTS_ENDPOINT,
    fetchingMethod: 'SSR',
  })

  return {
    props: {
      products,
    },
  }
}

const Products = async () => {
  const response = await getProducts()

  const { products } = response.props

  if (!products || Object.keys(products).length === 0) {
    notFound()
  }

  return <ProductPage products={products} />
}

export default Products
