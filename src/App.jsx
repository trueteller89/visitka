import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import Layout from './components/Layout'
import EventPage from './pages/EventPage'
import Home from './pages/Home'

function ScrollToTop() {
  const { pathname, state } = useLocation()

  useEffect(() => {
    if (!state?.scrollTo) window.scrollTo({ top: 0 })
  }, [pathname, state])

  return null
}

function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/event/:id" element={<EventPage />} />
          <Route path="*" element={<EventPage />} />
        </Route>
      </Routes>
    </HashRouter>
  )
}

export default App