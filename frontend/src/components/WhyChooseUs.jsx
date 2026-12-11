import { BadgeCheck, CircleDollarSign, HeartHandshake, ShieldCheck, Sparkles, UsersRound } from 'lucide-react'
import SectionTitle from '../common/SectionTitle'

const features = [
  ['Professional Beauty Services', Sparkles], ['Experienced Staff', UsersRound],
  ['Quality Products', BadgeCheck], ['Hygienic Environment', ShieldCheck],
  ['Affordable Pricing', CircleDollarSign], ['Personalised Care', HeartHandshake],
]

export default function WhyChooseUs() {
  return (
    <section className="section why-section" aria-labelledby="why-heading">
      <div className="container">
        <SectionTitle id="why-heading" title="Why Choose Us" />
        <ul className="features-grid">
          {features.map(([label, Icon]) => <li key={label}><span className="category-icon"><Icon size={25} strokeWidth={1.4} aria-hidden="true" /></span><span>{label}</span></li>)}
        </ul>
      </div>
    </section>
  )
}
