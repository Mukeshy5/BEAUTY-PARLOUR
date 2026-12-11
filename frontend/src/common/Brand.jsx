import { Flower2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { salon } from './site'

export default function Brand({ onClick }) {
  return (
    <Link className="brand" to="/" onClick={onClick} aria-label={`${salon.name} home`}>
      <span className="brand-mark"><Flower2 size={23} strokeWidth={1.45} aria-hidden="true" /></span>
      <span className="brand-name" aria-hidden="true"><span>Annu</span><small>BEAUTY PARLOUR</small></span>
    </Link>
  )
}
