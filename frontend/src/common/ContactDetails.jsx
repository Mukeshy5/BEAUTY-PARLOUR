import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { salon, whatsappUrl } from './site'

export default function ContactDetails({ className = '', productName }) {
  const { phone, whatsapp, email, address } = salon.contact
  const inquiry = productName ? `Hello ${salon.name}! I'd like to ask about ${productName}.` : undefined
  const subject = productName ? `?subject=${encodeURIComponent(`Product enquiry: ${productName}`)}` : ''
  const methods = [
    { label: 'Phone', value: phone, href: phone && `tel:${phone.replace(/[^+\d]/g, '')}`, Icon: Phone },
    { label: 'WhatsApp', value: whatsapp, href: whatsappUrl(inquiry), Icon: MessageCircle },
    { label: 'Email', value: email, href: email && `mailto:${email}${subject}`, Icon: Mail },
    { label: 'Salon address', value: address, Icon: MapPin },
  ]

  return (
    <ul className={`contact-details ${className}`}>
      {methods.map(({ label, value, href, Icon }) => (
        <li key={label}>
          <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
          <div>
            <span className="contact-label">{label}</span>
            {href ? <a href={href}>{value}</a> : <span>{value || 'Coming soon'}</span>}
          </div>
        </li>
      ))}
    </ul>
  )
}
