import PageIntro from '../common/PageIntro'
import Gallery from '../components/Gallery'

export default function GalleryPage() {
  return (
    <>
      <PageIntro title="The Gallery" description="Explore bridal looks, salon treatments and styling inspiration." />
      <Gallery showTitle={false} />
    </>
  )
}
