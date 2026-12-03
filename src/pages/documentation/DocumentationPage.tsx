import { useParams } from 'react-router-dom'
import { documentTitles } from '../../entities/catalog/documents'
import { TitledPage } from '../titled/TitledPage'

export function DocumentationPage() {
  const { slug } = useParams()
  const title = slug ? documentTitles[slug] : undefined

  return <TitledPage title={title ?? 'Страница не найдена'} />
}
