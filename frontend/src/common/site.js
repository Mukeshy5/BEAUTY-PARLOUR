import salon from '../../../shared/salon.json'

export { salon }

export const navigation = [
  ['Home', '/'], ['About', '/about'], ['Services', '/services'],
  ['Product', '/products'], ['Rent Booking', '/rent-booking'],
  ['Gallery', '/gallery'], ['Testimonials', '/testimonials'], ['Contact', '/contact'],
]

export function whatsappUrl(message = `Hello ${salon.name}! I'd like to ask about an appointment.`) {
  const digits = salon.contact.whatsapp.replace(/\D/g, '')
  return /^[1-9]\d{7,14}$/.test(digits) ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : ''
}

export const photo = (filename) => `/images/${filename}`
