import { useId, useRef, useState } from 'react'
import { CalendarDays, CheckCircle2, LoaderCircle, MessageCircle } from 'lucide-react'
import { appointmentErrors, cleanAppointment, salonNow } from '../../../shared/appointment.mjs'
import { salon, whatsappUrl } from '../common/site'

const empty = { name: '', phone: '', service: '', date: '', time: '', message: '' }
const fields = ['name', 'phone', 'service', 'date', 'time', 'message']

export default function BookingForm({ initialService = '' }) {
  const uid = useId()
  const form = useRef(null)
  const attempt = useRef(null)
  const [values, setValues] = useState({ ...empty, service: initialService })
  const [errors, setErrors] = useState({})
  const [failure, setFailure] = useState('')
  const [receipt, setReceipt] = useState(null)
  const [sending, setSending] = useState(false)
  const today = salonNow().date

  function change(event) {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: undefined }))
    setFailure('')
    setReceipt(null)
  }

  function report(fieldsWithErrors) {
    setErrors(fieldsWithErrors)
    const first = fields.find((field) => fieldsWithErrors[field])
    if (first) requestAnimationFrame(() => form.current?.elements.namedItem(first)?.focus())
  }

  async function submit(event) {
    event.preventDefault()
    if (sending) return
    setFailure('')
    setReceipt(null)
    const appointment = cleanAppointment(values)
    const validation = appointmentErrors(appointment)
    if (Object.keys(validation).length) return report(validation)

    setErrors({})
    setSending(true)
    const payload = JSON.stringify(appointment)
    if (attempt.current?.payload !== payload) {
      const requestId = Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, '0')).join('')
      attempt.current = { payload, requestId }
    }

    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 12000)
    try {
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...appointment, requestId: attempt.current.requestId }),
        signal: controller.signal,
      })
      const result = await response.json()
      if (!response.ok) {
        if (response.status === 409) attempt.current = null
        if (result.fields) report(result.fields)
        setFailure(result.message || 'We could not save your request. Please try again.')
        return
      }
      if (typeof result.reference !== 'string' || !/^ANNU-[0-9A-F]{16}$/.test(result.reference)) throw new Error('Missing appointment reference')
      setReceipt({ reference: result.reference, appointment })
      setValues({ ...empty })
      attempt.current = null
    } catch {
      setFailure('We could not verify that your request was saved. Please try again.')
    } finally {
      clearTimeout(timeout)
      setSending(false)
    }
  }

  const control = (name) => ({
    id: `${uid}-${name}`, name, value: values[name], onChange: change,
    'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `${uid}-${name}-error` : undefined,
  })
  const field = (name, label, input, wide = false) => (
    <div className={`form-field${wide ? ' field-wide' : ''}`}>
      <label htmlFor={`${uid}-${name}`}>{label}{name === 'message' && <span> (optional)</span>}</label>
      {input}
      {errors[name] && <small id={`${uid}-${name}-error`} className="field-error">{errors[name]}</small>}
    </div>
  )

  const details = receipt?.appointment ?? cleanAppointment(values)
  const serviceName = salon.services.find(({ id }) => id === details.service)?.name
  const chat = whatsappUrl([
    `Hello ${salon.name}! ${receipt ? 'I sent an appointment request.' : "I'd like to request an appointment."}`,
    receipt && `Reference: ${receipt.reference}`, details.name && `Name: ${details.name}`,
    details.phone && `Phone: ${details.phone}`, serviceName && `Service: ${serviceName}`,
    details.date && `Preferred date: ${details.date}`, details.time && `Preferred time: ${details.time}`,
    details.message && `Message: ${details.message}`,
  ].filter(Boolean).join('\n'))

  return (
    <form className="booking-form" ref={form} onSubmit={submit} noValidate aria-busy={sending}>
      <fieldset disabled={sending} className="form-grid">
        <legend className="sr-only">Appointment details</legend>
        {field('name', 'Full Name', <input {...control('name')} type="text" autoComplete="name" placeholder="Your full name" maxLength={80} required />)}
        {field('phone', 'Phone Number', <input {...control('phone')} type="tel" autoComplete="tel" placeholder="Your phone number" maxLength={30} required />)}
        {field('service', 'Select Service', <select {...control('service')} required><option value="">Choose a service</option>{salon.services.map(({ id, name }) => <option value={id} key={id}>{name}</option>)}</select>, true)}
        {field('date', 'Preferred Date', <input {...control('date')} type="date" min={today} required />)}
        {field('time', 'Preferred Time', <input {...control('time')} type="time" required />)}
        {field('message', 'Additional Message', <textarea {...control('message')} rows={2} maxLength={500} placeholder="Anything you’d like us to know?" />, true)}
      </fieldset>
      {failure && <p className="form-notice form-error" role="alert">{failure}</p>}
      {receipt && (
        <div className="form-notice form-success" role="status">
          <CheckCircle2 size={20} aria-hidden="true" />
          <p><strong>Appointment request received</strong><span>Reference {receipt.reference}. The salon will call to confirm availability.</span></p>
        </div>
      )}
      <div className="form-actions">
        <button className="button button-primary" type="submit" disabled={sending}>
          {sending ? <LoaderCircle size={17} className="spinner" aria-hidden="true" /> : <CalendarDays size={17} aria-hidden="true" />}
          {sending ? 'Sending…' : 'Book Now'}
        </button>
        {chat ? <a className="button button-outline" href={chat} target="_blank" rel="noreferrer"><MessageCircle size={17} aria-hidden="true" /> Book via WhatsApp</a>
          : <span className="whatsapp-unavailable"><MessageCircle size={17} aria-hidden="true" /> WhatsApp coming soon</span>}
      </div>
    </form>
  )
}
