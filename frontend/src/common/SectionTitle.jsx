import { Flower2 } from 'lucide-react'

export default function SectionTitle({ id, title, subtitle }) {
  return (
    <div className="section-title">
      <span className="flourish" aria-hidden="true"><Flower2 size={19} strokeWidth={1.5} /></span>
      <h2 id={id}>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}
