import PageIntro from '../common/PageIntro'
import About from '../components/About'
import WhyChooseUs from '../components/WhyChooseUs'

export default function AboutPage() {
  return (
    <>
      <PageIntro title="About Us" description="Meet Annu Beauty Parlour and discover our approach to beauty, wellness and personal care." />
      <About isPage />
      <WhyChooseUs />
    </>
  )
}
