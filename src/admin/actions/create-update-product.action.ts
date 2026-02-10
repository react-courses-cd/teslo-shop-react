import { tesloApi } from '@/api/teslo-api'
import type { Product } from '@/interfaces/product.interface'

export const createUpdateProductAction = async (
  productLike: Partial<Product> & { files?: File[] },
): Promise<Product> => {
  const { id, user, images = [], files = [], ...rest } = productLike

  const isCreating = id === 'new'

  rest.stock = Number(rest.stock || 0)
  rest.price = Number(rest.price || 0)

  //Preparing images
  if (files.length > 0) {
    const newImagesName = await uploadFiles(files)
    images.push(...newImagesName)
  }

  const { data } = await tesloApi<Product>({
    url: isCreating ? '/products' : `/products/${id}`,
    method: isCreating ? 'POST' : 'PATCH',
    data: {
      ...rest,
      images,
    },
  })

  return {
    ...data,
    images: data.images.map((image) => {
      if (image.includes('http')) return image
      return `${import.meta.env.VITE_API_URL}/files/product/${image}`
    }),
  }
}

export interface FileUploadResponse {
  secureUrl: string
  fileName: string
}

const uploadFiles = async (files: File[]) => {
  const uploadPromises = files.map(async (file) => {
    const formData = new FormData()
    formData.append('file', file)

    const { data } = await tesloApi<FileUploadResponse>({
      url: '/files/product',
      method: 'POST',
      data: formData,
    })

    return data.fileName
  })

  const uploadedFileName = await Promise.all(uploadPromises)
  return uploadedFileName
}
