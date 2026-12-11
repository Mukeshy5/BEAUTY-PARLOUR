import { CalendarDays, Flower2 } from 'lucide-react'
import BookingForm from './BookingForm'

export const bookingDescription = 'Choose a treatment and your preferred date and time. We’ll call you to confirm availability.'

export default function Booking({ initialService = '', isPage = false }) {
  return (
    <section className="section booking-section" aria-labelledby="booking-heading">
      <div className="container">
        <div className="booking-card">
          <div className="booking-copy">
            <span className="category-icon"><CalendarDays size={29} strokeWidth={1.4} aria-hidden="true" /></span>
            <h2 id="booking-heading">{isPage ? 'Your Appointment Details' : <>Book an<br className="desktop-break" /> Appointment</>}</h2>
            <p>{bookingDescription}</p>
            <Flower2 className="booking-flower" strokeWidth={0.55} aria-hidden="true" />
          </div>
          <BookingForm key={initialService} initialService={initialService} />
        </div>
      </div>
    </section>
  )
}
