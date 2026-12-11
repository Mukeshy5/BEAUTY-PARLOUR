import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaPinterestP, FaYoutube } from 'react-icons/fa6'
import Brand from './Brand'
import ContactDetails from './ContactDetails'
import { navigation, salon } from './site'

const socials = { Instagram: FaInstagram, Facebook: FaFacebookF, YouTube: FaYoutube, Pinterest: FaPinterestP }
const year = new Date().getFullYear()
const quickLinks = navigation.filter(([, path]) => ['/', '/about', '/services', '/gallery', '/contact'].includes(path))

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand"><Brand /><p>Stay Beautiful Always ♡</p></div>
          <nav aria-label="Quick links">
            <h2>Quick links</h2>
            <ul>{quickLinks.map(([label, path]) => <li key={path}><Link to={path}>{label}</Link></li>)}</ul>
          </nav>
          <div><h2>Get in touch</h2><ContactDetails /></div>
          <div>
            <h2>Follow us</h2>
            <ul className="socials">
              {Object.entries(socials).map(([label, Icon]) => {
                const href = salon.contact.social[label]
                return (
                  <li key={label}>
                    {href ? <a href={href} aria-label={label}><Icon aria-hidden="true" /></a> : <span aria-label={`${label} coming soon`} role="img" title={`${label} coming soon`}><Icon aria-hidden="true" /></span>}
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">© {year} {salon.name}. All rights reserved.</div>
      </div>
    </footer>
  )
}
