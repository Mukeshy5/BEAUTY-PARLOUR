import PageIntro from '../common/PageIntro'
import Testimonials from '../components/Testimonials'

export default function TestimonialsPage() {
  return (
    <>
      <PageIntro title="What Our Clients Say" description="This page shows sample testimonials while we gather customer reviews." />
      <Testimonials showTitle={false} />
    </>
  )
}
