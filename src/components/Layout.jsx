import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { CTA } from './Blocks'
import { pages } from '../data'
function Logo() {
  return (
    <Link to="/" className="logo">
      <img src="/mark.svg" alt="" />
      FITCORE
    </Link>
  )
}
function Nav() {
  return (
    <nav>
      {pages.map(({ path, label }) => (
        <NavLink key={path} to={path}>
          {label}
        </NavLink>
      ))}
    </nav>
  )
}
export function Header({ home }) {
  const [open, setOpen] = useState(false)
  return (
    <header
      className={home ? 'absolute top-0' : ''}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <div
        className="wrap flex items-center justify-between"
        onClick={(e) => e.target.closest('a') && setOpen(false)}
      >
        <Logo />
        <div className={open ? 'navigation open' : 'navigation'}>
          <Nav />
        </div>
        <CTA kind="outline" to="/contacts">
          Записаться
        </CTA>
        <button
          aria-label="Меню"
          aria-expanded={open}
          className="lg:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  )
}
export function Footer() {
  return (
    <footer className="wrap section">
      <div className="flex flex-wrap gap-8 justify-between">
        <Logo />
        <Nav />
      </div>
      <p className="mt-10">
        © FITCORE 2026. Демонстрационный сайт. Адрес, контакты, цены и профили тренеров приведены
        для примера.
      </p>
    </footer>
  )
}
