import React, { useEffect } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Home from './pages/Home'
import Contacts from './pages/Contacts'
import { pages, workouts, coaches, zones } from './data'
import { Gallery } from './components/Blocks'
import { Header, Footer } from './components/Layout'
import Prices from './components/Prices'

const contentByPath = {
  '/': <Home />,
  '/trainings': <Gallery items={workouts} action />,
  '/trainers': <Gallery items={coaches} action />,
  '/club': <Gallery items={zones} />,
  '/membership': <Prices compare />,
  '/contacts': <Contacts />,
}

function Page({ page }) {
  const { path, label, title, description } = page
  useEffect(() => {
    document.title = title + ' | FITCORE'
    document.querySelector('meta[name=description]').content = description
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [title, description])
  if (path === '/') return contentByPath[path]
  return (
    <section className="wrap section">
      <div className="eyebrow">{label}</div>
      <h1>{title}</h1>
      <p className="mb-10">{description}</p>
      {contentByPath[path]}
    </section>
  )
}

export default function App() {
  const { pathname, search } = useLocation()
  return (
    <>
      <Header key={'header' + pathname} home={pathname === '/'} />
      <motion.main key={pathname + search} initial={{ opacity: 0.6 }} animate={{ opacity: 1 }}>
        <Routes>
          {pages.map((page) => (
            <Route key={page.path} path={page.path} element={<Page page={page} />} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.main>
      <Footer />
    </>
  )
}
