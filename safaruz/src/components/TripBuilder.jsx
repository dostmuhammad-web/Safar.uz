import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Calendar,
  Check,
  Info,
  Clock,
  Minus,
  Plus,
  Route,
  Sparkles,
  Users,
  X,
} from 'lucide-react'
import {
  BUILDER_PRESETS,
  COMFORT_LEVELS,
  TOURS,
  USD_TO_UZS,
  formatUsd,
  formatUzs,
} from '../data/tours'
import { Eyebrow, PatternBackdrop } from './Ornament'

const ROUTE_ORDER = ['chimgan', 'tashkent', 'samarkand', 'bukhara', 'qizilqum', 'khiva']

function defaultDate() {
  const d = new Date()
  d.setDate(d.getDate() + 14)
  return d.toISOString().split('T')[0]
}

export default function TripBuilder({ onBookCustom, showToast }) {
  const [selectedIds, setSelectedIds] = useState(['samarkand', 'bukhara', 'khiva'])
  const [comfort, setComfort] = useState('komfort')
  const [travelers, setTravelers] = useState(2)
  const [date, setDate] = useState(defaultDate)
  const [vipTransport, setVipTransport] = useState(false)
  const [photoService, setPhotoService] = useState(false)
  const [promoInput, setPromoInput] = useState('')
  const [promoRate, setPromoRate] = useState(0)
  const [promoCode, setPromoCode] = useState('')
  const [promoError, setPromoError] = useState('')

  function toggleTour(id) {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  function applyPreset(ids) {
    setSelectedIds(ids)
  }

  function applyPromo() {
    const code = promoInput.trim().toUpperCase()
    if (!code) {
      setPromoError('Promokod kiriting (masalan, SAFAR10)')
      return
    }
    if (code === 'SAFAR10') {
      setPromoRate(0.1)
      setPromoCode('SAFAR10')
      setPromoError('')
      setPromoInput('')
      showToast('SAFAR10 promokodi qo‘llandi: qo‘shimcha 10% chegirma!', 'success')
    } else if (code === 'NAVRUZ15') {
      setPromoRate(0.15)
      setPromoCode('NAVRUZ15')
      setPromoError('')
      setPromoInput('')
      showToast('NAVRUZ15 promokodi qo‘llandi: qo‘shimcha 15% chegirma!', 'success')
    } else {
      setPromoError('Bunday promokod topilmadi. SAFAR10 yoki NAVRUZ15 kodlarini sinab ko‘ring.')
    }
  }

  function removePromo() {
    setPromoRate(0)
    setPromoCode('')
    setPromoError('')
  }

  const calc = useMemo(() => {
    const ordered = [...selectedIds].sort((a, b) => ROUTE_ORDER.indexOf(a) - ROUTE_ORDER.indexOf(b))
    const items = ordered.map((id) => TOURS.find((t) => t.id === id)).filter(Boolean)
    const totalDays = items.reduce((sum, t) => sum + t.days, 0)
    const totalNights = items.reduce((sum, t) => sum + t.nights, 0)
    const basePerPerson = items.reduce((sum, t) => sum + t.dayRate * t.days, 0)
    const comfortObj = COMFORT_LEVELS.find((c) => c.id === comfort)
    const adjustedPerPerson = basePerPerson * comfortObj.mult
    const subtotal = adjustedPerPerson * travelers
    const groupRate = travelers >= 4 ? 0.1 : travelers === 3 ? 0.05 : 0
    const groupDiscount = subtotal * groupRate
    const afterGroup = subtotal - groupDiscount
    const promoDiscount = afterGroup * promoRate
    const extras = (vipTransport ? totalDays * 38 : 0) + (photoService ? 110 : 0)
    const total = Math.max(0, afterGroup - promoDiscount + extras)
    return {
      ordered,
      items,
      totalDays,
      totalNights,
      basePerPerson,
      comfortObj,
      subtotal,
      groupRate,
      groupDiscount,
      promoDiscount,
      extras,
      total,
      perPerson: travelers > 0 ? total / travelers : 0,
    }
  }, [selectedIds, comfort, travelers, promoRate, vipTransport, photoService])

  function handleBook() {
    if (calc.items.length === 0) return
    const cityList = calc.items.map((i) => i.city).join(' → ')
    const payload = {
      id: 'custom',
      title: `Individual marshrut: ${cityList}`,
      short: `${calc.totalDays} kunlik maxsus safar • ${calc.comfortObj.label} darajasi`,
      days: calc.totalDays,
      nights: calc.totalNights,
      price: Math.round(calc.perPerson),
      totalFixed: Math.round(calc.total),
      image: calc.items[0].image,
      position: 'center',
      routeSummary: calc.items.map((t) => `${t.city} (${t.days} kun)`).join(' • '),
      fixedGuests: travelers,
      fixedDate: date,
      includes: [
        `${calc.comfortObj.hotel} (${calc.totalNights} kecha)`,
        'Shaxsiy gid va shaharlararo qulay transport',
        'Barcha ko‘rsatilgan yo‘nalishlar bo‘yicha ekskursiyalar',
        vipTransport ? 'Individual VIP minibus xizmati kiritilgan' : 'Guruh transfer xizmati',
        photoService ? 'Professional fotograf hamrohlik xizmati (2 soat)' : 'Kunlik nonushta',
      ],
    }
    onBookCustom(payload)
  }

  return (
    <section className="section builder-section" id="builder">
      <PatternBackdrop />
      <div className="container builder-container">
        <div className="section-head-row builder-head">
          <div>
            <Eyebrow light>Onlayn safar konstruktori</Eyebrow>
            <h2 className="section-title section-title--light">
              O‘z marshrutingizni <em>qo‘lingiz bilan</em> yarating
            </h2>
            <p className="section-lead section-lead--light">
              Shaharlarni tanlang, qulaylik darajasini belgilang — umumiy narx va yo‘l xaritasi darhol hisoblanadi.
            </p>
          </div>
          <div className="promo-hint-card">
            <Sparkles size={18} />
            <div>
              <strong>Maxsus chegirma kodi bormi?</strong>
              <span>Pastda <code>SAFAR10</code> yoki <code>NAVRUZ15</code> kiriting</span>
            </div>
          </div>
        </div>

        <div className="builder-shell">
          <div className="builder-form-card">
            <div className="builder-step">
              <div className="builder-step__head">
                <span className="step-number">1</span>
                <div>
                  <h3>Yo‘nalishlarni tanlang</h3>
                  <p>Geo-marshrut bo‘yicha eng qulay ketma-ketlik avtomatik tuziladi</p>
                </div>
              </div>

              <div className="preset-row">
                <span>Tayyor shablonlar:</span>
                {BUILDER_PRESETS.map((p) => (
                  <button key={p.id} type="button" onClick={() => applyPreset(p.ids)}>
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="builder-dest-grid">
                {TOURS.map((tour) => {
                  const checked = selectedIds.includes(tour.id)
                  return (
                    <button
                      key={tour.id}
                      type="button"
                      className={`builder-dest-item ${checked ? 'is-selected' : ''}`}
                      aria-pressed={checked}
                      onClick={() => toggleTour(tour.id)}
                    >
                      <img src={tour.image} alt="" loading="lazy" style={{ objectPosition: tour.position }} />
                      <div className="builder-dest-item__info">
                        <strong>{tour.city}</strong>
                        <span>{tour.days} kun • ${tour.dayRate * tour.days}</span>
                      </div>
                      <span className={`builder-check ${checked ? 'is-checked' : ''}`}>
                        {checked && <Check size={13} strokeWidth={3} />}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="builder-step">
              <div className="builder-step__head">
                <span className="step-number">2</span>
                <div>
                  <h3>Qulaylik darajasini belgilang</h3>
                  <p>Mehmonxona va servis darajasi tur narxiga ta’sir qiladi</p>
                </div>
              </div>
              <div className="comfort-grid">
                {COMFORT_LEVELS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`comfort-card ${comfort === c.id ? 'is-selected' : ''}`}
                    aria-pressed={comfort === c.id}
                    onClick={() => setComfort(c.id)}
                  >
                    {c.popular && <span className="comfort-popular">Ommabop</span>}
                    <strong>{c.label}</strong>
                    <span className="comfort-hotel">{c.hotel}</span>
                    <p>{c.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="builder-step">
              <div className="builder-step__head">
                <span className="step-number">3</span>
                <div>
                  <h3>Sana, guruh va qo‘shimcha xizmatlar</h3>
                  <p>3 va undan ko‘p kishi uchun avtomatik guruh chegirmasi ishlaydi</p>
                </div>
              </div>

              <div className="builder-fields-row">
                <div className="builder-field">
                  <label>Sayohatchilar soni</label>
                  <div className="stepper">
                    <button
                      type="button"
                      aria-label="Kamaytirish"
                      disabled={travelers <= 1}
                      onClick={() => setTravelers((n) => Math.max(1, n - 1))}
                    >
                      <Minus size={16} />
                    </button>
                    <span>
                      <Users size={15} /> {travelers} kishi
                    </span>
                    <button
                      type="button"
                      aria-label="Ko‘paytirish"
                      disabled={travelers >= 20}
                      onClick={() => setTravelers((n) => Math.min(20, n + 1))}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>

                <div className="builder-field">
                  <label htmlFor="builder-date">Safar boshlanish sanasi</label>
                  <div className="date-input-box">
                    <Calendar size={17} />
                    <input
                      id="builder-date"
                      type="date"
                      value={date}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="extras-row">
                <label className="extra-checkbox">
                  <input type="checkbox" checked={vipTransport} onChange={(e) => setVipTransport(e.target.checked)} />
                  <span className="checkbox-ui"><Check size={13} /></span>
                  <span>
                    <strong>Individual VIP transport</strong>
                    <small>+${38} / kuniga butun guruh uchun</small>
                  </span>
                </label>
                <label className="extra-checkbox">
                  <input type="checkbox" checked={photoService} onChange={(e) => setPhotoService(e.target.checked)} />
                  <span className="checkbox-ui"><Check size={13} /></span>
                  <span>
                    <strong>Professional fotograf</strong>
                    <small>+${110} bir martalik fotosessiya</small>
                  </span>
                </label>
              </div>

              <div className="promo-box">
                <div className="promo-input-row">
                  <input
                    type="text"
                    placeholder="Promokod kiriting (SAFAR10)"
                    value={promoInput}
                    aria-label="Promokod"
                    onChange={(e) => {
                      setPromoInput(e.target.value)
                      if (promoError) setPromoError('')
                    }}
                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), applyPromo())}
                  />
                  <button type="button" className="btn btn-dark btn-sm" onClick={applyPromo}>
                    Qo‘llash
                  </button>
                </div>
                {promoCode && (
                  <div className="promo-success">
                    <Check size={14} /> <strong>{promoCode}</strong> faol — {Math.round(promoRate * 100)}% chegirma berildi
                    <button type="button" aria-label="Promokodni olib tashlash" onClick={removePromo}>
                      <X size={14} />
                    </button>
                  </div>
                )}
                {promoError && (
                  <div className="promo-error">
                    <Info size={14} /> {promoError}
                  </div>
                )}
              </div>
            </div>
          </div>

          <aside className="builder-summary" aria-live="polite">
            <div className="builder-summary__head">
              <Route size={20} />
              <h3>Sizning marshrutingiz</h3>
            </div>

            {calc.items.length > 0 ? (
              <>
                <div className="route-timeline">
                  <div className="route-node route-node--start">
                    <span className="route-dot" />
                    <div>
                      <strong>Jo‘nash nuqtasi</strong>
                      <small>Sizning shaxringizdan O‘zbekistonga</small>
                    </div>
                  </div>
                  {calc.items.map((item) => (
                    <div key={item.id} className="route-node">
                      <span className="route-dot" />
                      <div>
                        <strong>{item.city}</strong>
                        <small>
                          {item.days} kun • {item.categoryLabel}
                        </small>
                      </div>
                      <button
                        type="button"
                        aria-label={`${item.city}ni marshrutdan chiqarish`}
                        onClick={() => toggleTour(item.id)}
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="builder-summary__meta">
                  <span><Clock size={15} /> {calc.totalDays} kun / {calc.totalNights} kecha</span>
                  <span><Users size={15} /> {travelers} kishi</span>
                </div>

                <div className="price-lines">
                  <div className="price-line">
                    <span>Bazaviy dastur narxi ({travelers} kishi)</span>
                    <span>${formatUsd(calc.basePerPerson * travelers)}</span>
                  </div>
                  {comfort !== 'standart' && (
                    <div className="price-line">
                      <span>“{calc.comfortObj.label}” qulaylik to‘lovi</span>
                      <span>+${formatUsd(calc.subtotal - calc.basePerPerson * travelers)}</span>
                    </div>
                  )}
                  {calc.groupDiscount > 0 && (
                    <div className="price-line price-line--discount">
                      <span>Guruh chegirmasi ({Math.round(calc.groupRate * 100)}%)</span>
                      <span>−${formatUsd(calc.groupDiscount)}</span>
                    </div>
                  )}
                  {calc.promoDiscount > 0 && (
                    <div className="price-line price-line--discount">
                      <span>Promokod chegirmasi ({Math.round(promoRate * 100)}%)</span>
                      <span>−${formatUsd(calc.promoDiscount)}</span>
                    </div>
                  )}
                  {calc.extras > 0 && (
                    <div className="price-line">
                      <span>Qo‘shimcha xizmatlar</span>
                      <span>+${formatUsd(calc.extras)}</span>
                    </div>
                  )}
                </div>

                <div className="builder-total">
                  <div>
                    <span>Jami safar narxi</span>
                    <small>1 kishi uchun o‘rtacha ${formatUsd(calc.perPerson)}</small>
                  </div>
                  <div className="builder-total__amount">
                    ${formatUsd(calc.total)}
                    <small>≈ {formatUzs(calc.total * USD_TO_UZS)}</small>
                  </div>
                </div>

                <button type="button" className="btn btn-gold btn-block btn-lg" onClick={handleBook}>
                  Shu marshrutni band qilish
                  <ArrowRight size={18} />
                </button>
                <p className="builder-summary__note">
                  Hozir hech qanday to‘lov olinmaydi — menejer 15 daqiqada marshrut tafsilotlarini tasdiqlaydi.
                </p>
              </>
            ) : (
              <div className="builder-empty">
                <Route size={36} />
                <h4>Hali yo‘nalish tanlanmagan</h4>
                <p>Kamida bitta shaharni tanlang yoki tayyor marshrutlardan birini tanlang.</p>
                <button
                  type="button"
                  className="btn btn-gold btn-sm"
                  onClick={() => applyPreset(BUILDER_PRESETS[0].ids)}
                >
                  Klassik Ipak yo‘lini tanlash
                </button>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  )
}
