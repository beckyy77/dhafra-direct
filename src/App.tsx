import { I18nProvider } from './lib/i18n'
import { useRoute } from './lib/router'
import { Layout } from './components/Layout'
import Home from './pages/Home'
import CreateShop from './pages/CreateShop'
import ShopPage from './pages/ShopPage'
import Directory from './pages/Directory'
import Planner from './pages/Planner'
import Impact from './pages/Impact'

function Routes() {
  const [page = '', ...rest] = useRoute()
  let view
  switch (page) {
    case 'create': view = <CreateShop />; break
    case 'directory': view = <Directory />; break
    case 'plan': view = <Planner />; break
    case 'impact': view = <Impact />; break
    case 'shop': view = <ShopPage key={rest[0]} id={rest[0]} />; break
    case 's': view = <ShopPage key={rest[0]} data={rest[0]} />; break
    default: view = <Home />
  }
  return <Layout route={page}>{view}</Layout>
}

export default function App() {
  return (
    <I18nProvider>
      <Routes />
    </I18nProvider>
  )
}
