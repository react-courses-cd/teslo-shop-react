import { CustomPagination } from '@/components/custom/CustomPagination'
import { CustomJumbotron } from '@/shop/components/CustomJumbotron'
import { ProductGrid } from '@/shop/components/ProductGrid'
import { useProducts } from '@/shop/hooks/useProducts'
import { useParams } from 'react-router'

export const GenderPage = () => {
  const { gender } = useParams()
  const { data } = useProducts()

  const genderLabel =
    gender === 'men'
      ? 'Hombres'
      : gender === 'women'
        ? 'Mujeres'
        : gender === 'kid'
          ? 'Niños'
          : 'Todos'

  return (
    <>
      <CustomJumbotron
        title={`Proudctos para ${genderLabel}`}
        subtitle="Ropa minimalista y elegante inspirada en el diseño futurista de Tesla. Calidad premium para un estilo atemporal."
      />

      <ProductGrid products={data?.products || []} />

      <CustomPagination totalPages={data?.pages || 1} />
    </>
  )
}
