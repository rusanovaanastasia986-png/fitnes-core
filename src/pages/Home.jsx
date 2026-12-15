import React from 'react'
import { Dumbbell, Users, Clock3 } from 'lucide-react'
import { Section, Gallery } from '../components/Blocks'
import Prices from '../components/Prices'
import Hero from '../components/Hero'
import { zones, workouts } from '../data'
export default function Home() {
  return (
    <>
      <Hero />
      <div id="more" className="bg-[#202320]">
        <div className="wrap grid md:grid-cols-3 gap-8 py-12">
          {[
            [Dumbbell, 'Оборудование', 'Свободные веса и блочные тренажёры'],
            [Users, 'Поддержка тренера', 'Персональные программы под ваши цели'],
            [Clock3, 'Удобный график', 'Занятия с раннего утра до позднего вечера'],
          ].map(([Icon, name, text]) => (
            <div key={name}>
              <Icon color="#B7FF35" size={30} />
              <h3>{name}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
      <Section title="Популярные тренировки" to="/trainings" label="Все тренировки">
        <Gallery items={workouts.slice(0, 3)} />
      </Section>
      <Section title="Внутри клуба" to="/club" label="О клубе">
        <Gallery items={zones.slice(0, 2)} />
      </Section>
      <Section title="Клубные карты" to="/membership" label="Сравнить тарифы">
        <p className="mb-6">Цены и условия приведены для примера.</p>
        <Prices />
      </Section>
      <Section title="Готовы начать?" to="/contacts" label="Записаться на визит" />
    </>
  )
}
