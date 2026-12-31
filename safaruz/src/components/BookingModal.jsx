import { useState } from 'react'
import { Check, CircleCheck, Copy, Info, LoaderCircle, Minus, Plus, ShieldCheck } from 'lucide-react'
import { formatUzs, formatUsd, TOURS, USD_TO_UZS } from '../data/tours'
import ModalShell from './ModalShell'

function defaultDate() {
  const d = new Date()
  d.setDate(d.getDate() + 7)
  return d.toISOString().split('T')[0]
}

export default function BookingModal({ item, allowSwitch = false, initialDate, initialGuests, onClose, onSubmitBooking, onViewBookings, showToast }) {
  const [currentItem, setCurrentItem] = useState(item)
  const isConsult = !currentItem || currentItem.price === 0
  const [form, setForm] = useState({
    name: '',
    phone: '+998 ',
    email: '',
    date: item?.fixedDate || initialDate || defaultDate(),
    guests: item?.fixedGuests || initialGuests || 2,
    notes: item?.routeSummary ? `Marshrut: ${item.routeSummary}` : '',
    payment: 'office',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [confirmed, setConfirmed] = useState(null)
  const [copied, setCopied] = useState(false)

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  function validate() {
    const next = {}
    if (form.name.trim().length < 3) next.name = 'Ism va familiyangizni to‘liq kiriting (kamida 3 harf).'
    const digits = form.phone.replace(/\D/g, '')
    if (digits.length < 9 || digits.length > 13) next.phone = 'To‘g‘ri telefon raqamini kiriting, masalan +998 90 123 45 67.'
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Email formati noto‘g‘ri kiritilgan.'
    if (!form.date) next.date = 'Safar sanasini tanlang.'
    else if (form.date < new Date().toISOString().split('T')[0]) next.date = 'O‘tgan sanaga bandlov qilish mumkin emas.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    setTimeout(() => {
      const code = `SFZ-${Math.floor(10000 + Math.random() * 90000)}`
      const pricePerPerson = isConsult ? 0 : currentItem.price
      const total = pricePerPerson * (isConsult ? 1 : form.guests)
      const booking = {
        id: code,
        title: isConsult ? 'Bepul sayohat maslahati' : currentItem.title,
        image: currentItem?.image || '/images/registan-night.jpg',
        date: form.date,
        guests: isConsult ? 1 : form.guests,
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        notes: form.notes.trim(),
        total,
        pricePerPerson,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      }
      onSubmitBooking(booking)
      setConfirmed(booking)
      setSubmitting(false)
    }, 750)
  }

  async function copyCode() {
    if (!confirmed) return
    try {
      await navigator.clipboard.writeText(confirmed.id)
      setCopied(true)
      showToast('Bandlov raqami nusxalandi', 'success')
    } catch {
      showToast(`Sizning bandlov raqamingiz: ${confirmed.id}`, 'info')
    }
  }

  const total = isConsult ? 0 : (currentItem.price || 0) * form.guests

  return (
    <ModalShell onClose={onClose} labelledBy="booking-modal-title" className="booking-modal">
      {confirmed ? (
        <div className="booking-success">
          <div className="booking-success__icon">
            <CircleCheck size={46} />
          </div>
          <h2 id="booking-modal-title">{confirmed.total > 0 ? 'Bandlovingiz qabul qilindi!' : 'So‘rovingiz qabul qilindi!'}</h2>
          <p className="booking-success__lead">
            Rahmat, <strong>{confirmed.name}</strong>! Menejerimiz <strong>{confirmed.phone}</strong> raqami orqali 15 daqiqa ichida siz bilan bog‘lanadi.
          </p>

          <div className="booking-code-box">
            <div>
              <small>Bandlov raqami</small>
              <strong>{confirmed.id}</strong>
            </div>
            <button type="button" onClick={copyCode} aria-label="Bandlov raqamini nusxalash">
              {copied ? <Check size={18} /> : <Copy size={18} />}
            </button>
          </div>

          <div className="booking-summary-card">
            <div className="booking-summary-card__row"><span>Xizmat / Tur</span><strong>{confirmed.title}</strong></div>
            <div className="booking-summary-card__row"><span>Sana</span><strong>{confirmed.date}</strong></div>
            {confirmed.total > 0 && (
              <>
                <div className="booking-summary-card__row"><span>Mehmonlar soni</span><strong>{confirmed.guests} kishi</strong></div>
                <div className="booking-summary-card__row booking-summary-card__total">
                  <span>To‘lov miqdori</span><strong>${formatUsd(confirmed.total)}</strong>
                </div>
              </>
            )}
          </div>

          <div className="booking-success__actions">
            <button type="button" className="btn btn-dark" onClick={onClose}>Yopish</button>
            <button type="button" className="btn btn-outline-dark" onClick={onViewBookings}>Buyurtmalarimni ko‘rish</button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="booking-modal__header">
            <span className="booking-step-tag">{isConsult ? 'Bepul konsultatsiya' : 'Onlayn bandlov • Oldindan to‘lovsiz'}</span>
            <h2 id="booking-modal-title">{isConsult ? 'Bepul maslahat so‘rovi' : 'Safarni band qilish'}</h2>
            <p>Ma’lumotlaringizni qoldiring — menejerimiz siz bilan tez orada bog‘lanadi.</p>
          </div>

          {currentItem && (
            <div className="booking-item-preview">
              <img src={currentItem.image} alt="" />
              <div className="booking-item-preview__text">
                <strong>{currentItem.title}</strong>
                <span>{currentItem.short || 'Mahalliy gid va mehmonxona xizmati bilan'}</span>
                {allowSwitch && (
                  <select
                    aria-label="Boshqa tur tanlash"
                    className="booking-switch-select"
                    value={TOURS.some((t) => t.id === currentItem.id) ? currentItem.id : ''}
                    onChange={(e) => {
                      const found = TOURS.find((t) => t.id === e.target.value)
                      if (found) setCurrentItem(found)
                    }}
                  >
                    {TOURS.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.title} — ${t.price}
                      </option>
                    ))}
                  </select>
                )}
              </div>
              {!isConsult && (
                <div className="booking-item-preview__price">
                  ${currentItem.price}<small> / kishi</small>
                </div>
              )}
            </div>
          )}

          <div className="form-grid-2">
            <div className="form-group">
              <label htmlFor="bk-name">Ism va familiya *</label>
              <input
                id="bk-name"
                type="text"
                className={`form-input ${errors.name ? 'has-error' : ''}`}
                placeholder="Masalan: Dilnoza Karimova"
                value={form.name}
                onChange={(e) => update('name', e.target.value)}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="bk-phone">Telefon raqami *</label>
              <input
                id="bk-phone"
                type="tel"
                className={`form-input ${errors.phone ? 'has-error' : ''}`}
                placeholder="+998 90 123 45 67"
                value={form.phone}
                onChange={(e) => update('phone', e.target.value)}
              />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="bk-email">Email manzil (ixtiyoriy)</label>
              <input
                id="bk-email"
                type="email"
                className={`form-input ${errors.email ? 'has-error' : ''}`}
                placeholder="siz@example.com"
                value={form.email}
                onChange={(e) => update('email', e.target.value)}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="bk-date">Sayohat sanasi *</label>
              <input
                id="bk-date"
                type="date"
                className={`form-input ${errors.date ? 'has-error' : ''}`}
                min={new Date().toISOString().split('T')[0]}
                value={form.date}
                onChange={(e) => update('date', e.target.value)}
              />
              {errors.date && <span className="field-error">{errors.date}</span>}
            </div>

            {!isConsult && (
              <div className="form-group">
                <label>Sayohatchilar soni</label>
                <div className="stepper stepper--form">
                  <button type="button" aria-label="Kamaytirish" disabled={form.guests <= 1} onClick={() => update('guests', Math.max(1, form.guests - 1))}>
                    <Minus size={15} />
                  </button>
                  <span>{form.guests} kishi</span>
                  <button type="button" aria-label="Ko‘paytirish" disabled={form.guests >= 20} onClick={() => update('guests', Math.min(20, form.guests + 1))}>
                    <Plus size={15} />
                  </button>
                </div>
              </div>
            )}

            <div className={`form-group ${isConsult ? 'form-group--full' : ''}`}>
              <label htmlFor="bk-notes">Qo‘shimcha izoh yoki talablar</label>
              <textarea
                id="bk-notes"
                rows={2}
                placeholder="Bolalar bilan sayohat, vegetarian ovqat, alohida tilgi gid..."
                value={form.notes}
                onChange={(e) => update('notes', e.target.value)}
              />
            </div>
          </div>

          {!isConsult && (
            <div className="booking-total-bar">
              <div>
                <span>Umumiy summa ({form.guests} kishi)</span>
                <small>≈ {formatUzs(total * USD_TO_UZS)} • Naqd yoki karta orqali safarda to‘lash mumkin</small>
              </div>
              <strong>${formatUsd(total)}</strong>
            </div>
          )}

          <p className="booking-safe-note">
            <ShieldCheck size={16} /> Ma’lumotlaringiz himoyalangan. Bepul bekor qilish — safardan 14 kun oldin.
          </p>

          <button type="submit" className="btn btn-gold btn-block btn-lg" disabled={submitting}>
            {submitting ? (
              <>
                <LoaderCircle size={19} className="spin-icon" /> Yuborilmoqda...
              </>
            ) : isConsult ? (
              'Maslahat uchun so‘rov yuborish'
            ) : (
              'Bandlovni tasdiqlash'
            )}
          </button>
          <div className="booking-info-line">
            <Info size={13} /> Tasdiqlash tugmasini bosish orqali siz maxfiylik siyosati bilan rozilik bildirasiz.
          </div>
        </form>
      )}
    </ModalShell>
  )
}
