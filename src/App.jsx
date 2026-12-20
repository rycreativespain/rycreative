import Seo from './components/Seo'
import SiteLayout from './layouts/SiteLayout'
import { getRoute } from './routes'

export default function App({ pathname = '/' }) {
  const route = getRoute(pathname)
  const Page = route.component

  return (
    <>
      <Seo route={route} />
      {route.layout === 'legal' ? (
        <Page route={route} />
      ) : (
        <SiteLayout route={route}>
          <Page route={route} />
        </SiteLayout>
      )}
    </>
  )
}
