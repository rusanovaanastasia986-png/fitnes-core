import React from 'react'
import { plans } from '../plans'
import { CTA } from './Blocks'

function PlanCard({ plan }) {
  const { name, price, featured, features } = plan
  return (
    <article className={'panel flex flex-col ' + (featured ? 'featured' : '')}>
      <h3>{name}</h3>
      <p className="my-5">
        <strong>{price.toLocaleString('ru')} ₽</strong> / мес.
      </p>
      <ul className="grow mb-8">
        {features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <CTA kind={featured ? '' : 'outline'} to={'/contacts?topic=' + encodeURIComponent(name)}>
        Выбрать {name}
      </CTA>
    </article>
  )
}
function Comparison() {
  const services = Object.keys(plans[0].comparison)
  return (
    <div className="mt-16">
      <h2>Сравнение тарифов</h2>
      <table>
        <thead>
          <tr>
            <th>Услуга</th>
            {plans.map((plan) => (
              <th key={plan.name}>{plan.name}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {services.map((service) => (
            <tr key={service}>
              <td>{service}</td>
              {plans.map((plan) => (
                <td key={plan.name}>{plan.comparison[service]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
export default function Prices({ compare = false }) {
  return (
    <>
      <div className="grid md:grid-cols-3 gap-4">
        {plans.map((plan) => (
          <PlanCard key={plan.name} plan={plan} />
        ))}
      </div>
      {compare && <Comparison />}
    </>
  )
}
