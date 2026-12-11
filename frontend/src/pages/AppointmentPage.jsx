import { useSearchParams } from 'react-router-dom'
import PageIntro from '../common/PageIntro'
import { salon } from '../common/site'
import Booking from '../components/Booking'

export default function AppointmentPage() {
  const [search] = useSearchParams()
  const initialService = salon.services.find(({ id }) => id === search.get('service'))?.id

  return (
    <>
      <PageIntro title="Book an Appointment" description="Request a facial, bridal makeup, hair styling or another salon treatment at Annu Beauty Parlour." />
      <Booking initialService={initialService} isPage />
    </>
  )
}
