import { useEffect } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

export default function Layout() {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
      if (navigationType !== 'POP') document.getElementById('main-content')?.focus({ preventScroll: true })
    }
  }, [pathname, hash, navigationType])

  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}><Outlet /></main>
      <Footer />
    </>
  )
}
