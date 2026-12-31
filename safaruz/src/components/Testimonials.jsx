import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, MapPin, Quote, Star } from 'lucide-react'
import { TESTIMONIALS } from '../data/tours'
import { Eyebrow, PatternBackdrop } from './Ornament'

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [paused])

  const item = TESTIMONIALS[index]

  function prev() {
    setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  }

  function next() {
    setIndex((i) => (i + 1) % TESTIMONIALS.length)
  }

  return (
    <section
      className="section testimonials-section"
      id="reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <PatternBackdrop />
      <div className="container reviews-container">
        <div className="reviews-left">
          <Eyebrow light>Sayohatchilar fikri</Eyebrow>
          <h2 className="section-title section-title--light">
            Har bir safardan keyin qoladigan <em>eng qimmatli meros</em> — samimiy fikrlar
          </h2>

          <div className="review-summary-cards">
            <div className="review-mini-stat">
              <strong>4.9 / 5</strong>
              <span className="stars-inline">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} fill="currentColor" />
                ))}
              </span>
              <small>O‘rtacha reyting</small>
            </div>
            <div className="review-mini-stat">
              <strong>96%</strong>
              <small>SafarUz’ni do‘stlariga tavsiya qiladi</small>
            </div>
            <div className="review-mini-stat">
              <strong>2 400+</strong>
              <small>Tekshirilgan ijobiy sharhlar</small>
            </div>
          </div>

          <div className="reviews-photo-stack" aria-hidden="true">
            <img src="/images/khiva-palace.jpg" alt="" loading="lazy" className="stack-1" />
            <img src="/images/plates.jpg" alt="" loading="lazy" className="stack-2" />
          </div>
        </div>

        <div className="review-card" aria-live="polite">
          <div className="review-card__top">
            <span className="review-quote-icon">
              <Quote size={28} />
            </span>
            <div className="stars-inline review-stars">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={17} fill="currentColor" />
              ))}
            </div>
          </div>

          <blockquote key={index} className="review-quote-text">
            “{item.text}”
          </blockquote>

          <div className="review-card__author">
            <div className="review-avatar" style={{ backgroundColor: item.color }}>
              {item.initials}
            </div>
            <div>
              <strong>{item.name}</strong>
              <span><MapPin size={12} /> {item.location}</span>
            </div>
            <div className="review-tour-tag">
              <small>{item.date}</small>
              <span>{item.tour}</span>
            </div>
          </div>

          <div className="review-card__controls">
            <div className="review-dots">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  className={`review-dot ${i === index ? 'is-active' : ''}`}
                  aria-label={`${i + 1}-sharhni ko‘rsatish`}
                  aria-current={i === index}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <div className="review-arrows">
              <button type="button" onClick={prev} aria-label="Oldingi sharh">
                <ChevronLeft size={20} />
              </button>
              <button type="button" onClick={next} aria-label="Keyingi sharh">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
