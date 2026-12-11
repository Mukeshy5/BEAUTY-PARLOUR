import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import catalog from '../../../shared/products.json'
import { photo } from '../common/site'

const categories = [...new Set(catalog.items.map(({ category }) => category))]

export default function ProductCatalog() {
  const [selected, setSelected] = useState('')
  const products = selected ? catalog.items.filter(({ category }) => category === selected) : catalog.items

  return (
    <section className="section products-section" aria-label="Product catalogue">
      <div className="container">
        <div className="product-toolbar">
          <div className="product-filters" role="group" aria-label="Filter by product category">
            {['', ...categories].map((category) => (
              <button key={category} type="button" aria-pressed={selected === category} onClick={() => setSelected(category)}>
                {category || 'All Products'}
              </button>
            ))}
          </div>
          {catalog.sample && <p className="sample-caption">Sample catalogue</p>}
        </div>
        <p className="sr-only" role="status">{products.length} {products.length === 1 ? 'product' : 'products'} shown</p>
        <div className="service-grid">
          {products.map(({ id, name, category, description, image, price }) => (
            <article key={id} className="service-card product-card">
              <div className="service-image"><img src={photo(image)} alt="" loading="lazy" decoding="async" width="508" height="508" /></div>
              <div className="service-body">
                <p className="product-category">{category}</p>
                <h2>{name}</h2>
                <p>{description}</p>
                {price && <p className="service-price">{price}</p>}
                <Link className="text-link" to={`/contact?product=${encodeURIComponent(id)}`} aria-label={`Enquire about ${name}`}>
                  Enquire Now <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
