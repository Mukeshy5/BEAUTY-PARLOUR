import salon from './salon.json' with { type: 'json' }

const salonClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: salon.timezone,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

export function salonNow(now = new Date()) {
  const parts = Object.fromEntries(salonClock.formatToParts(now).map(({ type, value }) => [type, value]))
  return { date: `${parts.year}-${parts.month}-${parts.day}`, time: `${parts.hour}:${parts.minute}` }
}

export function cleanAppointment(values) {
  const { name, phone, service, date, time, message } = values ?? {}
  const trim = (value) => typeof value === 'string' ? value.trim() : ''
  return { name: trim(name), phone: trim(phone), service: trim(service), date: trim(date), time: trim(time), message: trim(message) }
}

export function appointmentErrors({ name, phone, service, date, time, message }, now = salonNow()) {
  const errors = {}
  const phoneDigits = phone.replace(/\D/g, '')
  const parsedDate = new Date(`${date}T00:00:00Z`)
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date) && !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().startsWith(`${date}T`)

  if (name.length < 2 || name.length > 80) errors.name = 'Enter your full name (2–80 characters).'
  if (!/^\+?[\d\s().-]+$/.test(phone) || phone.length > 30 || phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = 'Enter a valid phone number with 10–15 digits.'
  }
  if (!salon.services.some(({ id }) => id === service)) errors.service = 'Choose a service.'
  if (!validDate || date < now.date) errors.date = 'Choose today or a future date.'
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) errors.time = 'Choose a valid time.'
  else if (date === now.date && time <= now.time) errors.time = 'Choose a later time for today.'
  if (message.length > 500) errors.message = 'Keep your message within 500 characters.'

  return errors
}
