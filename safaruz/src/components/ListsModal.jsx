import { useState } from 'react'
import { Calendar, Heart, Luggage, MapPin, Trash2, Users, X } from 'lucide-react'
import { formatUsd } from '../data/tours'
import ModalShell from './ModalShell'

export default function ListsModal({
  initialTab = 'saved',
  tours,
  favorites,
  bookings,
  onToggleFavorite,
  onCancelBooking,
  onOpenTour,
  onBookTour,
  onClose,
  onBrowseTours,
}) {
  const [tab, setTab] = useState(initialTab)
  const [confirmCancelId, setConfirmCancelId] = useState(null)

  const savedTours = tours.filter((t) => favorites.includes(t.id))
  const sortedBookings = [...bookings].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))

  return (
    <ModalShell onClose={onClose} labelledBy="lists-modal-title" className="lists-modal">
      <div className="lists-modal__head">
        <h2 id="lists-modal-title">Mening safarlarim</h2>
        <div className="lists-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'saved'}
            className={tab === 'saved' ? 'is-active' : ''}
            onClick={() => setTab('saved')}
          >
            <Heart size={16} /> Saqlanganlar ({savedTours.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'bookings'}
            className={tab === 'bookings' ? 'is-active' : ''}
            onClick={() => setTab('bookings')}
          >
            <Luggage size={16} /> Buyurtmalarim ({bookings.filter((b) => b.status !== 'cancelled').length})
          </button>
        </div>
      </div>

      <div className="lists-modal__body">
        {tab === 'saved' ? (
          savedTours.length > 0 ? (
            <div className="saved-list">
              {savedTours.map((tour) => (
                <div key={tour.id} className="saved-item">
                  <img src={tour.image} alt={tour.title} style={{ objectPosition: tour.position }} />
                  <div className="saved-item__info">
                    <h4>{tour.title}</h4>
                    <p><MapPin size={13} /> {tour.city} • {tour.days} kun / {tour.nights} kecha</p>
                    <strong className="saved-item__price">${tour.price} <small>/ kishi</small></strong>
                  </div>
                  <div className="saved-item__actions">
                    <button type="button" className="btn btn-dark btn-sm" onClick={() => onBookTour(tour)}>
                      Band qilish
                    </button>
                    <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => onOpenTour(tour)}>
                      Batafsil
                    </button>
                    <button
                      type="button"
                      className="saved-remove-btn"
                      aria-label={`${tour.city} turini saqlanganlardan olib tashlash`}
                      onClick={() => onToggleFavorite(tour.id)}
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state empty-state--compact">
              <div className="empty-state__icon"><Heart size={28} /></div>
              <h3>Hali saqlangan turlar yo‘q</h3>
              <p>Yoqtirgan turlaringizni yurakcha belgisi orqali saqlab qo‘ying.</p>
              <button type="button" className="btn btn-dark btn-sm" onClick={onBrowseTours}>Turlarni ko‘rish</button>
            </div>
          )
        ) : sortedBookings.length > 0 ? (
          <div className="bookings-list">
            {sortedBookings.map((b) => (
              <div key={b.id} className={`booking-history-card ${b.status === 'cancelled' ? 'is-cancelled' : ''}`}>
                <img src={b.image} alt="" />
                <div className="booking-history-card__main">
                  <div className="booking-history-card__top">
                    <span className="booking-ref">{b.id}</span>
                    <span className={`status-pill ${b.status === 'cancelled' ? 'status-pill--cancelled' : ''}`}>
                      {b.status === 'cancelled' ? 'Bekor qilingan' : 'Tasdiqlangan'}
                    </span>
                  </div>
                  <h4>{b.title}</h4>
                  <div className="booking-history-meta">
                    <span><Calendar size={13} /> {b.date}</span>
                    <span><Users size={13} /> {b.guests} kishi</span>
                  </div>
                  <div className="booking-history-bottom">
                    <strong>{b.total > 0 ? `$${formatUsd(b.total)}` : 'Bepul maslahat'}</strong>
                    {b.status !== 'cancelled' && (
                      confirmCancelId === b.id ? (
                        <div className="confirm-cancel-row">
                          <button type="button" className="btn-danger-sm" onClick={() => { onCancelBooking(b.id); setConfirmCancelId(null) }}>
                            Ha, bekor qilish
                          </button>
                          <button type="button" className="btn-link-sm" onClick={() => setConfirmCancelId(null)}>
                            Qoldirish
                          </button>
                        </div>
                      ) : (
                        <button type="button" className="btn-cancel-link" onClick={() => setConfirmCancelId(b.id)}>
                          <Trash2 size={13} /> Bekor qilish
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state empty-state--compact">
            <div className="empty-state__icon"><Luggage size={28} /></div>
            <h3>Hozircha faol buyurtmalar yo‘q</h3>
            <p>Tanlangan tur yoki konstruktor yordamida o‘zingizga xos marshrut yarating.</p>
            <button type="button" className="btn btn-dark btn-sm" onClick={onBrowseTours}>Tur tanlash</button>
          </div>
        )}
      </div>
    </ModalShell>
  )
}
