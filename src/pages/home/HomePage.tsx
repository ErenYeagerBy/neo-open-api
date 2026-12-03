import { ApiCatalog } from '../../widgets/catalog/ApiCatalog'
import { usePageTitle } from '../../shared/lib/usePageTitle'

export function HomePage() {
  usePageTitle('NEO Open API')
  return <ApiCatalog />
}
