import { CalendarDays } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import catalog from '../../../shared/products.json'
import ContactDetails from '../common/ContactDetails'
import PageIntro from '../common/PageIntro'
import { photo } from '../common/site'

export default function ContactPage() {
  const [search] = useSearchParams()
  const product = catalog.items.find(({ id }) => id === search.get('product'))

  return (
    <>
      <PageIntro title="Contact" description="Contact Annu Beauty Parlour about services or request your next visit online." />
      <section className="section" aria-labelledby="contact-heading">
        <div className="container contact-grid">
          <div className="contact-card">
            <h2 id="contact-heading">{product ? `Ask about ${product.name}` : 'Get in touch'}</h2>
            <ContactDetails productName={product?.name} />
            <Link className="button button-primary" to="/appointment"><CalendarDays size={17} aria-hidden="true" /> Book Appointment</Link>
          </div>
          <img src={photo('salon.webp')} alt="Blush velvet salon chairs beneath arched brass mirrors" width="960" height="640" decoding="async" />
        </div>
      </section>
    </>
  )
}
