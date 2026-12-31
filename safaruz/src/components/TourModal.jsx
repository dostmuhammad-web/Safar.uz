import { useState } from 'react'
import {
  Calendar,
  Check,
  Clock,
  Compass,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Users,
  X,
} from 'lucide-react'
import { formatUsd, formatUzs, USD_TO_UZS } from '../data/tours'
import ModalShell from './ModalShell'

function defaultDate() {
  const d = new Date()
  d.setDate(d.getDate() + 7)
  return d.toISOString().split('T')[0]
}

export default function TourModal({ tour, onClose, onBook, isFavorite, onToggleFavorite }) {
  const [activeImg, setActiveImg] = useState(tour.gallery?.[0] || tour.image)
  const [date, setDate] = useState(defaultDate)
  const [guests, setGuests] = useState(2)

  const total = tour.price * guests

  return (
    <ModalShell onClose={onClose} labelledBy="tour-modal-title" className="tour-modal">
      <div className="tour-modal__hero">
        <img src={activeImg} alt={tour.title} style={{ objectPosition: tour.position || 'center' }} />
        <div className="tour-modal__hero-gradient" />
        <div className="tour-modal__hero-badges">
          <span className={`badge-pill badge-pill--${tour.badgeTone || 'gold'}`}>{tour.badge || tour.categoryLabel}</span>
          <span className="tour-modal__coords">{tour.coords}</span>
        </div>
        <div className="tour-modal__gallery-thumbs">
          {(tour.gallery || [tour.image]).map((src, i) => (
            <button
              key={src}
              type="button"
              className={src === activeImg ? 'is-active' : ''}
              onClick={() => setActiveImg(src)}
              aria-label={`${i + 1}-rasmni ko‘rish`}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      </div>

      <div className="tour-modal__content">
        <div className="tour-modal__main">
          <div className="tour-modal__top-meta">
            <span><MapPin size={15} /> {tour.region || tour.city}</span>
            <span className="rating-inline">
              <Star size={15} fill="currentColor" /> <strong>{tour.rating}</strong> ({tour.reviews} baho)
            </span>
          </div>
          <h2 id="tour-modal-title">{tour.title}</h2>
          <p className="tour-modal__desc">{tour.description || tour.short}</p>

          <div className="tour-spec-grid">
            <div><Clock size={18} /><span><small>Davomiyligi</small><strong>{tour.days} kun / {tour.nights} kecha</strong></span></div>
            <div><Users size={18} /><span><small>Guruh hajmi</small><strong>{tour.groupSize || 'Kichik guruh'}</strong></span></div>
            <div><Calendar size={18} /><span><small>Mavsum</small><strong>{tour.season || 'Yil davomida'}</strong></span></div>
            <div><Compass size={18} /><span><small>Til</small><strong>O‘zbek, Rus, Ingliz</strong></span></div>
          </div>

          {tour.highlights?.length > 0 && (
            <div className="tour-highlights-row">
              {tour.highlights.map((h) => (
                <span key={h}>{h}</span>
              ))}
            </div>
          )}

          {tour.itinerary?.length > 0 && (
            <div className="tour-itinerary">
              <h3>Kunlik sayohat dasturi</h3>
              <div className="itinerary-timeline">
                {tour.itinerary.map((day) => (
                  <div key={day.day} className="itinerary-day">
                    <div className="itinerary-day__badge">Kun {day.day}</div>
                    <div className="itinerary-day__body">
                      <h4>{day.title}</h4>
                      <p>{day.text}</p>
                      {day.meals && <small>Ovqatlanish: {day.meals}</small>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tour.includes && (
            <div className="includes-columns">
              <div className="includes-col includes-col--yes">
                <h3>Narxga kiritilgan</h3>
                <ul>
                  {tour.includes.map((item) => (
                    <li key={item}><span className="inc-icon inc-icon--yes"><Check size={13} /></span>{item}</li>
                  ))}
                </ul>
              </div>
              {tour.excludes && (
                <div className="includes-col includes-col--no">
                  <h3>Kiritilmagan</h3>
                  <ul>
                    {tour.excludes.map((item) => (
                      <li key={item}><span className="inc-icon inc-icon--no"><X size={13} /></span>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        <aside className="tour-book-card">
          <div className="tour-book-card__price">
            <div>
              <small>Kishi boshiga</small>
              <strong>${tour.price}</strong>
            </div>
            <span className="rating-pill"><Star size={13} fill="currentColor" /> {tour.rating}</span>
          </div>

          <label className="field-label" htmlFor="tm-date">Safar sanasi</label>
          <input
            id="tm-date"
            type="date"
            className="form-input"
            value={date}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => setDate(e.target.value)}
          />

          <label className="field-label">Sayohatchilar</label>
          <div className="stepper stepper--full">
            <button type="button" aria-label="Kamaytirish" disabled={guests <= 1} onClick={() => setGuests((g) => Math.max(1, g - 1))}>
              <Minus size={16} />
            </button>
            <span>{guests} kishi</span>
            <button type="button" aria-label="Ko‘paytirish" disabled={guests >= 20} onClick={() => setGuests((g) => Math.min(20, g + 1))}>
              <Plus size={16} />
            </button>
          </div>

          <div className="tour-book-total">
            <span>Taxminiy summa</span>
            <strong>${formatUsd(total)}</strong>
          </div>
          <div className="tour-book-uzs">≈ {formatUzs(total * USD_TO_UZS)}</div>

          <button
            type="button"
            className="btn btn-gold btn-block btn-lg"
            onClick={() => onBook(tour, { date, guests })}
          >
            Band qilish
          </button>

          <button type="button" className={`btn btn-outline-fav btn-block ${isFavorite ? 'is-active' : ''}`} onClick={() => onToggleFavorite(tour.id)}>
            <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
            {isFavorite ? 'Saqlanganlarga qo‘shilgan' : 'Saqlanganlarga qo‘shish'}
          </button>

          <p className="tour-book-note">
            <ShieldCheck size={16} /> Hozir to‘lov talab qilinmaydi. 14 kun oldin bepul bekor qilish.
          </p>
        </aside>
      </div>
    </ModalShell>
  )
}
