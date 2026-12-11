import { useId, useState } from 'react'
import { ArrowRight, CalendarDays, Crown, Droplets, Flower2, Hand, Leaf, Scissors } from 'lucide-react'
import { Link } from 'react-router-dom'
import Dialog from '../common/Dialog'
import SectionTitle from '../common/SectionTitle'
import { photo, salon } from '../common/site'

const categoryIcons = {
  'facial-care': Flower2,
  'hair-services': Scissors,
  'bridal-makeup': Crown,
  'manicure-pedicure': Hand,
  'hair-removal': Droplets,
  'spa-services': Leaf,
}

export function ServiceCategories() {
  return (
    <nav className="category-strip" aria-label="Service categories">
      <div className="container category-grid">
        {Object.entries(categoryIcons).map(([id, Icon]) => {
          const { name } = salon.services.find((service) => service.id === id)
          return (
            <Link to={`/services#${id}`} key={id} className="category">
              <span className="category-icon"><Icon size={27} strokeWidth={1.35} aria-hidden="true" /></span>
              <span>{name}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}

export default function Services({ showTitle = true }) {
  const [active, setActive] = useState(null)
  const headingId = useId()
  const dialogTitleId = useId()
  const CardTitle = showTitle ? 'h3' : 'h2'

  return (
    <section className="section services-section" aria-labelledby={showTitle ? headingId : undefined} aria-label={showTitle ? undefined : 'Service menu'}>
      <div className="container">
        {showTitle && <SectionTitle id={headingId} title="Our Services" subtitle="Enhance Your Beauty with Our Special Services" />}
        <div className="service-grid">
          {salon.services.map((service) => (
            <article id={service.id} className="service-card" key={service.id}>
              <div className="service-image"><img src={photo(service.image)} alt={service.alt} loading="lazy" decoding="async" width="508" height="508" /></div>
              <div className="service-body">
                <CardTitle>{service.name}</CardTitle>
                <p>{service.description}</p>
                {service.price && <p className="service-price">{service.price}</p>}
                <button className="text-link" onClick={() => setActive(service)} aria-label={`Explore ${service.name}`}>Explore Service <ArrowRight size={16} aria-hidden="true" /></button>
              </div>
            </article>
          ))}
        </div>
      </div>
      {active && (
        <Dialog labelledBy={dialogTitleId} onClose={() => setActive(null)} className="service-dialog">
          <img src={photo(active.image)} alt={active.alt} width="508" height="508" />
          <div className="service-dialog-content">
            <h2 id={dialogTitleId}>{active.name}</h2>
            <p>{active.details}</p>
            {active.price && <p className="service-price">{active.price}</p>}
            <Link className="button button-primary" to={`/appointment?service=${active.id}`} onClick={() => setActive(null)}><CalendarDays size={18} aria-hidden="true" /> Book This Service</Link>
          </div>
        </Dialog>
      )}
    </section>
  )
}
