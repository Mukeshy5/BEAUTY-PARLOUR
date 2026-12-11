import { useEffect } from 'react'
import { salon } from './site'

export default function usePageMetadata(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${salon.name}` : `${salon.name} | Beauty Salon & Bridal Makeup`
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
