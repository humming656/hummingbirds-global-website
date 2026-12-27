import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Home from './pages/Home'

const ServicePage = lazy(() => import('./pages/ContentPages').then((module) => ({ default: module.ServicePage })))
const DestinationPage = lazy(() => import('./pages/ContentPages').then((module) => ({ default: module.DestinationPage })))
const GuidesPage = lazy(() => import('./pages/ContentPages').then((module) => ({ default: module.GuidesPage })))
const GuidePage = lazy(() => import('./pages/ContentPages').then((module) => ({ default: module.GuidePage })))
const CaseStudiesPage = lazy(() => import('./pages/ContentPages').then((module) => ({ default: module.CaseStudiesPage })))
const NotFoundPage = lazy(() => import('./pages/ContentPages').then((module) => ({ default: module.NotFoundPage })))

function RouteEffects() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      window.setTimeout(() => document.querySelector(location.hash)?.scrollIntoView(), 0)
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' })
    }
  }, [location.pathname, location.hash])

  return null
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <Suspense fallback={<div className="route-loading">Hummingbirds Global Services</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/destinations/:slug" element={<DestinationPage />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/guides/:slug" element={<GuidePage />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  )
}
