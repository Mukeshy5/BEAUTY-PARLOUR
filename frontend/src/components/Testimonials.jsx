import { useId } from 'react'
import { Quote, Star } from 'lucide-react'
import SectionTitle from '../common/SectionTitle'

// Replace these examples with approved customer reviews before publishing them as real feedback.
const reviews = [
  { name: 'Meera S.', initials: 'MS', text: 'My skin felt fresh after the facial, and I appreciated that the team took time to talk through my skin concerns.', rating: 5, demo: true },
  { name: 'Priya K.', initials: 'PK', text: 'I wanted soft bridal makeup that still felt like me. The look worked beautifully with my outfit and jewellery.', rating: 5, demo: true },
  { name: 'Riya M.', initials: 'RM', text: 'The stylist listened to how I wear my hair day to day. The cut was easy to manage even after I left the salon.', rating: 5, demo: true },
]

export default function Testimonials({ showTitle = true }) {
  const headingId = useId()

  return (
    <section className="section testimonials-section" aria-labelledby={showTitle ? headingId : undefined} aria-label={showTitle ? undefined : 'Testimonials'}>
      <div className="container">
        {showTitle && <SectionTitle id={headingId} title="What Our Clients Say" />}
        <div className="review-grid">
          {reviews.map(({ name, initials, text, rating, demo }) => (
            <figure className="review-card" key={name}>
              <div className="review-top">
                <span className="rating" role="img" aria-label={`${rating} of 5 stars`}>{Array.from({ length: rating }, (_, star) => <Star key={star} size={15} fill="currentColor" aria-hidden="true" />)}</span>
                <Quote size={28} strokeWidth={1.1} className="review-quote" aria-hidden="true" />
              </div>
              <blockquote>“{text}”</blockquote>
              <figcaption><span className="review-avatar" aria-hidden="true">{initials}</span><span><strong>{name}</strong>{demo && <small>Demo testimonial</small>}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
