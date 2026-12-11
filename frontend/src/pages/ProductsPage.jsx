import PageIntro from '../common/PageIntro'
import ProductCatalog from '../components/ProductCatalog'

export default function ProductsPage() {
  return (
    <>
      <PageIntro title="Beauty Products" description="Browse skin, hair, nail and body care, and ask the salon about a product." />
      <ProductCatalog />
    </>
  )
}
