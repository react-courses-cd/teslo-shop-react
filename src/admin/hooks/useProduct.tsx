import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { getProductByIdAction } from '../actions/get-product-by-id.action'
import { createUpdateProductAction } from '../actions/create-update-product.action'

export const useProduct = (id: string) => {
  const queryClient = useQueryClient()

  const query = useQuery({
    queryKey: ['product', { id }],
    queryFn: () => getProductByIdAction(id),
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutes
    enabled: !!id,
  })

  // TODO handle mutation
  const mutation = useMutation({
    mutationFn: createUpdateProductAction,
    onSuccess: (product) => {
      console.log('OnSuccess', product)
      //   Invalid cache
      queryClient.invalidateQueries({ queryKey: ['products'] })
      queryClient.invalidateQueries({
        queryKey: ['product', { id: product.id }],
      })
      //   update queryData
      queryClient.setQueryData(['products', { id: product.id }], product)
    },
  })

  return { ...query, mutation }
}
