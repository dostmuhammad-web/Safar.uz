import { useState } from 'react'
import { ArrowRight, Calendar, Clock, MapPin, Play, ShieldCheck, Star, Users } from 'lucide-react'
import { TOURS } from '../data/tours'
import { Eyebrow, StarMotif } from './Ornament'

function getTomorrow() {
  const d = new Date()
  d.setDate(d.getDate() + 7)
  return d.toISOString().split('T')[0]
}

export default function Hero({ onOpenTour, onOpenBooking, onQuickSearch }) {
  const [dest, setDest] = useState('all')
  const [date, setDate] = useState(getTomorrow())
  const [guests, setGuests] = useState('2')

  const featured = TOURS[0]

  function handleSubmit(e) {
    e.preventDefault()
    onQuickSearch({ dest, date, guests: Number(guests) })
  }

  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <img src="/images/hero-registan.jpg" alt="" fetchPriority="high" />
        <div className="hero__overlay" />
      </div>

      <div className="container hero__inner">
        <div className="hero__grid">
          <div className="hero__content">
            <Eyebrow light>UNESCO merosi • Mahalliy gidlar • Premium servis</Eyebrow>
            <h1 className="hero__title">
              Ming yillik sivilizatsiya, <em>bir safarda.</em>
            </h1>
            <p className="hero__lead">
              Samarqandning ko‘k gumbazlaridan Xiva labirintlari, Qizilqumning yulduzli kechalarigacha — O‘zbekistonning eng go‘zal manzillarini biz bilan kashf eting.
            </p>

            <div className="hero__cta-row">
              <button type="button" className="btn btn-gold btn-lg" onClick={() => onOpenBooking(featured)}>
                Safaringizni boshlang
                <ArrowRight size={18} />
              </button>
              <a href="#destinations" className="btn btn-glass btn-lg">
                <span className="play-dot">
                  <Play size={12} fill="currentColor" />
                </span>
                Yo‘nalishlarni ko‘rish
              </a>
            </div>

            <div className="hero__stats">
              <div className="hero-stat">
                <div className="hero-stat__value">
                  4.9<span>/5</span>
                </div>
                <div className="hero-stat__label">
                  <span className="stars-inline" aria-hidden="true">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" />
                    ))}
                  </span>
                  2 400+ ijobiy baho
                </div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat__value">12 500+</div>
                <div className="hero-stat__label">Baxtli sayohatchilar</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat__value">12 yil</div>
                <div className="hero-stat__label">Uzluksiz tajriba va ishonch</div>
              </div>
            </div>
          </div>

          <div className="hero__side">
            <article className="featured-card">
              <div className="featured-card__media" onClick={() => onOpenTour(featured)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onOpenTour(featured)}>
                <img src={featured.image} alt={featured.title} style={{ objectPosition: featured.position }} />
                <span className="featured-card__tag">
                  <StarMotif size={14} /> Hafta bestselleri
                </span>
                <span className="featured-card__price-float">$420<span> / kishi</span></span>
              </div>
              <div className="featured-card__body">
                <div className="featured-card__meta">
                  <span><Clock size={13} /> {featured.days} kun / {featured.nights} kecha</span>
                  <span><Star size={13} fill="currentColor" /> {featured.rating}</span>
                </div>
                <h3>{featured.title}</h3>
                <p>{featured.short}</p>
                <div className="featured-card__actions">
                  <button type="button" className="btn btn-dark btn-sm" onClick={() => onOpenTour(featured)}>
                    Batafsil
                  </button>
                  <button type="button" className="btn btn-outline-copper btn-sm" onClick={() => onOpenBooking(featured)}>
                    Band qilish
                  </button>
                </div>
              </div>
            </article>
            <div className="hero-guarantee">
              <ShieldCheck size={18} />
              <span>Bepul bekor qilish — safarga 14 kun qolganda</span>
            </div>
          </div>
        </div>

        <form className="quick-search" onSubmit={handleSubmit}>
          <div className="quick-search__field">
            <label htmlFor="qs-dest">Qayerga sayohat qilamiz?</label>
            <div className="quick-search__control">
              <MapPin size={19} />
              <select id="qs-dest" value={dest} onChange={(e) => setDest(e.target.value)}>
                <option value="all">Barcha yo‘nalishlar</option>
                {TOURS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.city} — {t.days} kunlik tur
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="quick-search__field">
            <label htmlFor="qs-date">Qachon jo‘nash rejalashtirilgan?</label>
            <div className="quick-search__control">
              <Calendar size={19} />
              <input id="qs-date" type="date" value={date} min={new Date().toISOString().split('T')[0]} onChange={(e) => setDate(e.target.value)} />
            </div>
          </div>

          <div className="quick-search__field">
            <label htmlFor="qs-guests">Nechta sayohatchi?</label>
            <div className="quick-search__control">
              <Users size={19} />
              <select id="qs-guests" value={guests} onChange={(e) => setGuests(e.target.value)}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'kishi' : 'kishi'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-gold quick-search__btn">
            Tur topish
            <ArrowRight size={18} />
          </button>
        </form>
      </div>
    </section>
  )
}
