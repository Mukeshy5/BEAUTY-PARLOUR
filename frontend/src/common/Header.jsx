import { useState } from 'react'
import { CalendarDays, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import Brand from './Brand'
import { navigation } from './site'

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  function handleEscape(event) {
    if (event.key !== 'Escape' || !open) return
    close()
    event.currentTarget.querySelector('.menu-toggle').focus()
  }

  return (
    <header className="site-header" onKeyDown={handleEscape}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="container header-inner">
        <Brand onClick={close} />
        <button className="menu-toggle icon-button" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="site-nav">
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="site-nav" className={`site-nav${open ? ' is-open' : ''}`} aria-label="Main navigation">
          {navigation.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'} onClick={close}>{label}</NavLink>)}
          <Link className="button button-primary mobile-book" to="/appointment" onClick={close}><CalendarDays size={17} aria-hidden="true" /> Book Appointment</Link>
        </nav>
        <Link className="button button-primary header-book" to="/appointment" onClick={close}><CalendarDays size={17} aria-hidden="true" /> Book Appointment</Link>
      </div>
    </header>
  )
}
