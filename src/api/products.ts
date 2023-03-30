// Data
import { PRODUCTS } from '~/data/products'

// Type
import { TProduct, TProducts } from '~/types/product'

export const getAllProducts = async (): Promise<TProducts> => PRODUCTS as TProducts

export type Params = {
  pid: string
}

type TProductParams = {
  params: Params
}

export type TProductsParams = TProductParams[]

export const getAllProductsId = async (): Promise<TProductsParams> => {
  const data = await getAllProducts()

  return data.map((product) => ({
    params: {
      pid: String(product.id),
    },
  }))
}

// The isNaN() function determines whether a value is NaN when converted to a number
const isInDb = (id: string): boolean => {
  if (Number.isNaN(+id)) return false

  const num = parseInt(id, 10)

  return num >= 1
}

export const getProductData = async (id: string): Promise<TProduct | null> => {
  if (!isInDb(id)) return null

  const data = PRODUCTS.find((product) => product.id === Number(id))

  return data as TProduct
}
