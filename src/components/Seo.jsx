import { useEffect } from 'react'
import { applySeoToDocument } from '../seo'

export default function Seo({ route }) {
  useEffect(() => {
    applySeoToDocument(route)
  }, [route])

  return null
}
