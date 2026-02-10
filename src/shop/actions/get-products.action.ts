import { tesloApi } from '@/api/teslo-api'

import type { ProductsResponse } from '@/interfaces/products.interface'

interface Options {
  limit?: number | string
  offset?: number | string
  gender?: string
  sizes?: string
  minPrice?: number
  maxPrice?: number
  query?: string
}

export const getProcutsActions = async (
  options: Options,
): Promise<ProductsResponse> => {
  const { limit, offset, gender, sizes, minPrice, maxPrice, query: q } = options
  const { data } = await tesloApi.get<ProductsResponse>('/products', {
    params: {
      limit,
      offset,
      gender,
      sizes,
      minPrice,
      maxPrice,
      q,
    },
  })

  const productsWithImageUrl = data.products.map((product) => ({
    ...product,
    images: product.images.map((image) => {
      if (image.includes('http')) return image
      return `${import.meta.env.VITE_API_URL}/files/product/${image}`
    }),
  }))

  return {
    ...data,
    products: productsWithImageUrl,
  }
}
