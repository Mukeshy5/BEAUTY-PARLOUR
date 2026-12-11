import { ArrowRight, Flower2, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { photo, salon } from '../common/site'

export const aboutDescription = 'At Annu Beauty Parlour, we believe that true beauty comes from self-care and confidence. Our professional team is dedicated to providing exceptional beauty and wellness services in a relaxing, hygienic and welcoming environment.'

export default function About({ isPage = false }) {
  return (
    <section className="section about-section" aria-labelledby="about-heading">
      <div className="container about-grid">
        <div className="about-visual">
          <img src={photo('facial.webp')} alt={salon.services[0].alt} width="508" height="508" loading="lazy" decoding="async" />
          <span className="about-seal" aria-hidden="true"><Flower2 size={34} strokeWidth={1.2} /></span>
        </div>
        <div className="about-copy">
          <p className="eyebrow">About Us</p>
          <h2 id="about-heading">About Annu<br className="desktop-break" /> Beauty Parlour</h2>
          <p>{aboutDescription}</p>
          <div className="about-values">
            <span><Sparkles size={17} aria-hidden="true" /> Beauty & wellness</span>
            <span><ShieldCheck size={17} aria-hidden="true" /> Hygiene</span>
            <span><HeartHandshake size={17} aria-hidden="true" /> Personal care</span>
          </div>
          <Link className="button button-outline" to={isPage ? '/services' : '/about'}>{isPage ? 'Explore Services' : 'Know More'} <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  )
}
