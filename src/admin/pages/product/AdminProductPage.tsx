// https://github.com/Klerith/bolt-product-editor
import { Navigate, useParams, useNavigate } from 'react-router'
import { toast } from 'sonner'

import { useProduct } from '@/admin/hooks/useProduct'
import { CustomFullScreenLoading } from '@/components/custom/CustomFullScreenLoading'
import { ProductForm } from './ui/ProductForm'
import type { Product } from '@/interfaces/product.interface'

export const AdminProductPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const { isLoading, data: product, isError, mutation } = useProduct(id || '')

  const productTitle = id === 'new' ? 'New product' : 'Edit product'
  const productSubtitle =
    id === 'new'
      ? 'Here you can create a new product.'
      : 'Here you can edit the product.'

  const handleSubmitForm = async (
    productLike: Partial<Product> & { files?: File[] },
  ) => {
    await mutation.mutateAsync(productLike, {
      onSuccess: (data) => {
        toast.success('Product saved successfully', {
          position: 'top-right',
        })
        navigate(`/admin/products/${data.id}`)
      },
      onError: (error) => {
        console.log(error)
        toast.error('Error saving product', {
          position: 'top-right',
        })
      },
    })
  }

  if (isError) {
    return <Navigate to="/admin/products" />
  }

  if (isLoading) {
    return <CustomFullScreenLoading />
  }

  if (!product) {
    return <Navigate to="/admin/products" />
  }

  return (
    <ProductForm
      title={productTitle}
      subtitle={productSubtitle}
      product={product}
      isPending={mutation.isPending}
      onSubmit={handleSubmitForm}
    />
  )
}
