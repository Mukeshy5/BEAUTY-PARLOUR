import usePageMetadata from '../common/usePageMetadata'
import About from '../components/About'
import Booking from '../components/Booking'
import Gallery from '../components/Gallery'
import Hero from '../components/Hero'
import Services, { ServiceCategories } from '../components/Services'
import Testimonials from '../components/Testimonials'
import WhyChooseUs from '../components/WhyChooseUs'

export default function HomePage() {
  usePageMetadata('', 'Annu Beauty Parlour offers facial care, bridal makeup, hair styling, nail care, waxing and spa treatments. Request your salon appointment online.')

  return (
    <>
      <Hero />
      <ServiceCategories />
      <About />
      <Booking />
      <Services />
      <Gallery />
      <Testimonials />
      <WhyChooseUs />
    </>
  )
}
