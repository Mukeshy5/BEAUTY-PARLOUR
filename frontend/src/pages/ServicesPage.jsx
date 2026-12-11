import PageIntro from '../common/PageIntro'
import Services, { ServiceCategories } from '../components/Services'

export default function ServicesPage() {
  return (
    <>
      <PageIntro title="Our Services" description="Enhance Your Beauty with Our Special Services" />
      <ServiceCategories />
      <Services showTitle={false} />
    </>
  )
}
