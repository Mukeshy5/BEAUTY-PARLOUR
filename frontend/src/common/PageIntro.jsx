import { useId } from 'react'
import { Flower2 } from 'lucide-react'
import usePageMetadata from './usePageMetadata'

export default function PageIntro({ title, description }) {
  usePageMetadata(title, description)
  const id = useId()

  return (
    <section className="page-intro" aria-labelledby={id}>
      <div className="container">
        <span className="flourish" aria-hidden="true"><Flower2 size={20} strokeWidth={1.45} /></span>
        <h1 id={id}>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  )
}
