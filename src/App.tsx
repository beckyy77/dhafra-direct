import { I18nProvider } from './lib/i18n'
import { useRoute } from './lib/router'
import { Layout } from './components/Layout'
import Home from './pages/Home'

function Routes() {
  const [page = '', ...rest] = useRoute()
  let view
  switch (page) {
    default: view = <Home />
  }
  void rest
  return <Layout route={page}>{view}</Layout>
}

export default function App() {
  return (
    <I18nProvider>
      <Routes />
    </I18nProvider>
  )
}
