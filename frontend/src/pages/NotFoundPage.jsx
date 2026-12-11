import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageIntro from '../common/PageIntro'

export default function NotFoundPage() {
  return (
    <>
      <PageIntro title="Page not found" description="This address doesn’t lead to a salon page." />
      <div className="section text-center"><Link className="button button-primary" to="/"><ArrowLeft size={17} aria-hidden="true" /> Back to Home</Link></div>
    </>
  )
}
