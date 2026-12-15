import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LoaderCircle } from 'lucide-react'
function validateContact(values) {
  const issues = {}
  if (!/\p{L}.*\p{L}/u.test(values.name.trim())) issues.name = 'Введите имя из двух или более букв'
  if (
    !/^[+\d ()-]+$/.test(values.phone) ||
    !/^([78]\d{10}|\d{10})$/.test(values.phone.replace(/\D/g, ''))
  )
    issues.phone = 'Введите российский номер из 10 или 11 цифр'
  return issues
}

export default function Contacts() {
  const topic = useSearchParams()[0].get('topic')
  const [status, setStatus] = useState('')
  const [errors, setErrors] = useState({})
  async function submit(e) {
    e.preventDefault()
    const values = Object.fromEntries(new FormData(e.currentTarget))
    const issues = validateContact(values)
    setErrors(issues)
    if (Object.keys(issues).length) return
    setStatus('pending')
    await new Promise((resolve) => setTimeout(resolve, 800))
    setStatus('done')
  }
  return (
    <div className="grid md:grid-cols-2 gap-10">
      <div>
        <h3>Адрес</h3>
        <p>Москва, ул. Спортивная, 12</p>
        <h3>Телефон и почта</h3>
        <a href="tel:+70000000000">+7 (000) 000-00-00</a>
        <br />
        <a href="mailto:club@fitcore.example">club@fitcore.example</a>
        <h3>Часы работы</h3>
        <p>
          Пн–Пт 06:00–23:00
          <br />
          Сб–Вс 08:00–22:00
        </p>
      </div>
      <form onSubmit={submit} className="panel" noValidate>
        <h3>Обратная связь</h3>
        <p>Демо-форма. Данные не сохраняются и не отправляются в клуб.</p>
        {status === 'done' ? (
          <div role="status" className="mt-8">
            Демонстрационная отправка завершена. Заявка не передана.
            <button type="button" className="button mt-6" onClick={() => setStatus('')}>
              Заполнить снова
            </button>
          </div>
        ) : (
          <fieldset disabled={status === 'pending'}>
            {['name', 'phone'].map((key, i) => (
              <label key={key}>
                {i ? 'Телефон' : 'Имя'} *
                <input
                  required
                  name={key}
                  type={i ? 'tel' : 'text'}
                  autoComplete={i ? 'tel' : 'name'}
                  aria-invalid={!!errors[key]}
                  maxLength={i ? 22 : 70}
                />
                {errors[key] && <span role="alert">{errors[key]}</span>}
              </label>
            ))}
            <label>
              Сообщение
              <textarea
                name="message"
                rows="3"
                maxLength="800"
                defaultValue={topic ? 'Меня интересует ' + topic + '.' : ''}
              />
            </label>
            <button className="button mt-6">
              {status === 'pending' ? (
                <>
                  <LoaderCircle className="animate-spin" />
                  Отправляем…
                </>
              ) : (
                'Отправить заявку'
              )}
            </button>
          </fieldset>
        )}
      </form>
    </div>
  )
}
