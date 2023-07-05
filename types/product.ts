// Libs
import type { StaticImageData } from 'next/legacy/image'

export type TProduct = {
  id: number
  name: string
  category: string
  images: {
    image: StaticImageData
    listImage?: StaticImageData[]
  }
  imageAlt: string
  description: string
  details: {
    id: number
    content: string
  }[]
  color: string
  price: number
  discount: number
  sellCount: number
  rating: number
}

export type TProducts = TProduct[]
