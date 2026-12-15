import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export function CTA({ to = '/membership', children = 'Вступить в клуб', kind = '' }) {
  return (
    <Link className={'button ' + kind} to={to}>
      {children}
      <ArrowUpRight size={21} />
    </Link>
  )
}
export function Gallery({ items, action = false }) {
  return (
    <div
      className={'grid gap-6 md:grid-cols-2 ' + (items.length % 3 === 0 ? 'lg:grid-cols-3' : '')}
    >
      {items.map(({ image, title, description, tag }) => (
        <article key={title}>
          <div className="overflow-hidden rounded-xl">
            <img className="photo" src={'/images/' + image + '.webp'} loading="lazy" alt={title} />
          </div>
          {tag && <small>{tag}</small>}
          <h3>{title}</h3>
          <p>{description}</p>
          {action && (
            <CTA kind="plain" to={'/contacts?topic=' + encodeURIComponent(title)}>
              Записаться
            </CTA>
          )}
        </article>
      ))}
    </div>
  )
}
export function Section({ title, to, label, children }) {
  return (
    <section className="wrap section">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-9">
        <h2>{title}</h2>
        {to && (
          <CTA to={to} kind="plain">
            {label}
          </CTA>
        )}
      </div>
      {children}
    </section>
  )
}
