import { ArrowLeft, KeyRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import usePageMetadata from '../common/usePageMetadata'

export default function RentBookingPage() {
  usePageMetadata('Rent Booking', 'Rent booking at Annu Beauty Parlour is coming soon.')

  return (
    <section className="section rent-section" aria-labelledby="rent-heading">
      <div className="container">
        <div className="rent-card">
          <span className="category-icon"><KeyRound size={28} strokeWidth={1.4} aria-hidden="true" /></span>
          <h1 id="rent-heading">Rent Booking</h1>
          <p>Coming soon</p>
          <Link className="button button-outline" to="/"><ArrowLeft size={17} aria-hidden="true" /> Back to Home</Link>
        </div>
      </div>
    </section>
  )
}
