import { ArrowUpRight, CalendarDays, Flower2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { photo } from '../common/site'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <Flower2 className="hero-flower" strokeWidth={0.5} aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span aria-hidden="true" /> Welcome to Annu</p>
          <h1 id="hero-title"><span className="hero-script">Annu</span><span className="hero-title">Beauty Parlour</span></h1>
          <p className="hero-tagline">Look Beautiful <span aria-hidden="true">•</span> Feel Confident</p>
          <p className="hero-subtitle">Where Elegance Meets Beauty</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/appointment"><CalendarDays size={19} strokeWidth={1.7} aria-hidden="true" /> Book Appointment</Link>
            <Link className="text-link" to="/services">Explore Services <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="hero-visual">
          <picture>
            <source media="(max-width: 640px)" srcSet={photo('hero-mobile.webp')} />
            <img src={photo('hero.webp')} alt="Woman with soft rose makeup and styled waves in a blush salon" width="1440" height="960" fetchPriority="high" />
          </picture>
          <span className="hero-seal" aria-hidden="true"><Flower2 size={24} strokeWidth={1.2} /></span>
        </div>
      </div>
    </section>
  )
}
