import { useId, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react'
import Dialog from '../common/Dialog'
import SectionTitle from '../common/SectionTitle'
import { photo } from '../common/site'

const images = [
  ['Bridal makeup', 'bridal.webp', 'Bride wearing traditional jewellery and soft rose makeup'],
  ['Facial treatments', 'facial.webp', 'Aesthetician applying a facial mask to a client'],
  ['Hair styling', 'hair.webp', 'Stylist finishing long brunette waves'],
  ['Salon interior', 'salon.webp', 'Blush salon chairs and arched brass mirrors'],
  ['Nail art', 'nails.webp', 'Glossy rose manicure against pink silk'],
  ['Beauty transformations', 'transformation.webp', 'Finished soft-glam makeup and wavy shoulder-length hair'],
]

export default function Gallery({ showTitle = true }) {
  const [index, setIndex] = useState(null)
  const headingId = useId()
  const captionId = useId()
  const active = images[index]

  function move(offset) {
    setIndex((current) => (current + offset + images.length) % images.length)
  }

  function handleKeyboard(event) {
    if (event.key === 'ArrowLeft') move(-1)
    if (event.key === 'ArrowRight') move(1)
  }

  return (
    <section className="section gallery-section" aria-labelledby={showTitle ? headingId : undefined} aria-label={showTitle ? undefined : 'Gallery images'}>
      <div className="container">
        {showTitle && <SectionTitle id={headingId} title="The Gallery" />}
        <div className="gallery-grid">
          {images.map(([label, image], position) => (
            <button key={image} className="gallery-tile" onClick={() => setIndex(position)} aria-label={`View ${label.toLowerCase()}`}>
              <img src={photo(image)} alt="" loading="lazy" decoding="async" width="508" height="508" />
              <span>{label}<Maximize2 size={16} aria-hidden="true" /></span>
            </button>
          ))}
        </div>
      </div>
      {active && (
        <Dialog className="lightbox" labelledBy={captionId} onClose={() => setIndex(null)} onKeyDown={handleKeyboard}>
          <img src={photo(active[1])} alt={active[2]} />
          <div className="lightbox-caption">
            <button className="icon-button" aria-label="Previous image" onClick={() => move(-1)}><ChevronLeft aria-hidden="true" /></button>
            <p id={captionId} aria-live="polite">{active[0]} <small>{index + 1} / {images.length}</small></p>
            <button className="icon-button" aria-label="Next image" onClick={() => move(1)}><ChevronRight aria-hidden="true" /></button>
          </div>
        </Dialog>
      )}
    </section>
  )
}
