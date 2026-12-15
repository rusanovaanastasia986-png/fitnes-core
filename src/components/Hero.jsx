import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowDown } from 'lucide-react'
import { CTA } from '../components/Blocks'

const slides = [
  { image: 14, alt: 'Приседания со штангой' },
  { image: 13, alt: 'Упражнения с канатами' },
  { image: 17, alt: 'Силовая тренировка' },
]
export default function Hero() {
  const [index, setIndex] = useState(0)
  const slide = slides[index]
  function move(step) {
    setIndex((current) => (current + step + slides.length) % slides.length)
  }
  return (
    <section className="hero">
      <motion.img
        key={index}
        initial={{ opacity: 0.3, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.65 }}
        className={'cover slide' + index}
        src={'/images/' + slide.image + '.webp'}
        fetchPriority="high"
        alt={slide.alt}
      />
      <div className="shade" />
      <div className="wrap relative">
        <div className="eyebrow">Премиальный фитнес-клуб</div>
        <h1>
          TRAIN HARD.
          <br />
          <em>LIVE STRONG.</em>
        </h1>
        <p>
          Современное оборудование, сильная команда тренеров и атмосфера, в которой хочется стать
          лучше.
        </p>
        <CTA />
      </div>
      <div className="wrap controls flex items-center gap-3">
        <button aria-label="Предыдущий слайд" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <button aria-label="Следующий слайд" onClick={() => move(1)}>
          <ArrowRight />
        </button>
        <span aria-live="polite" className="ml-3">
          0{index + 1}
        </span>
        <div className="track">
          <div style={{ width: ((index + 1) * 100) / slides.length + '%' }} />
        </div>
        <span className="text-neutral-400">{String(slides.length).padStart(2, '0')}</span>
        <a href="#more" className="ml-auto flex items-center gap-3">
          <span className="hidden sm:inline">Листайте вниз</span>
          <ArrowDown size={19} />
        </a>
      </div>
    </section>
  )
}
