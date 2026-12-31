import { useMemo } from 'react'
import {
  ArrowUpRight,
  BedDouble,
  Clock,
  Compass,
  Heart,
  MapPin,
  Search,
  SlidersHorizontal,
  Star,
  Users,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import { CATEGORIES, TOURS } from '../data/tours'
import { Eyebrow } from './Ornament'

export default function Destinations({
  category,
  setCategory,
  search,
  setSearch,
  sort,
  setSort,
  savedOnly,
  setSavedOnly,
  favorites,
  onToggleFavorite,
  onOpenTour,
  onOpenBooking,
}) {
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    let list = TOURS.filter((t) => {
      const matchCat = category === 'all' || t.category === category
      const matchSaved = !savedOnly || favorites.includes(t.id)
      const matchSearch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.city.toLowerCase().includes(q) ||
        t.region.toLowerCase().includes(q) ||
        t.highlights.some((h) => h.toLowerCase().includes(q))
      return matchCat && matchSaved && matchSearch
    })

    if (sort === 'price-asc') list = [...list].sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') list = [...list].sort((a, b) => b.price - a.price)
    else if (sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    else list = [...list].sort((a, b) => b.reviews - a.reviews)

    return list
  }, [category, search, sort, savedOnly, favorites])

  const hasActiveFilter = category !== 'all' || search.trim() !== '' || savedOnly

  function resetFilters() {
    setCategory('all')
    setSearch('')
    setSavedOnly(false)
  }

  return (
    <section className="section destinations-section" id="destinations">
      <div className="container">
        <div className="section-head-row">
          <div>
            <Eyebrow>Ommabop marshrutlar</Eyebrow>
            <h2 className="section-title">Sizni kutayotgan <em>manzillar</em></h2>
            <p className="section-lead">
              Har bir paketga qulay mehmonxona, tajribali gid va puxta rejalashtirilgan dastur kiritilgan.
            </p>
          </div>
          <div className="dest-count-badge">
            <strong>{filtered.length}</strong>
            <span>/ {TOURS.length} tur ko‘rsatilmoqda</span>
          </div>
        </div>

        <div className="dest-toolbar">
          <div className="filter-pills" role="tablist" aria-label="Tur kategoriyalari">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={category === c.id}
                className={`filter-pill ${category === c.id ? 'is-active' : ''}`}
                onClick={() => setCategory(c.id)}
              >
                {c.label}
              </button>
            ))}
            <button
              type="button"
              className={`filter-pill filter-pill--fav ${savedOnly ? 'is-active' : ''}`}
              onClick={() => setSavedOnly((v) => !v)}
            >
              <Heart size={14} fill={savedOnly ? 'currentColor' : 'none'} />
              Saqlanganlar {favorites.length > 0 && `(${favorites.length})`}
            </button>
          </div>

          <div className="dest-tools-right">
            <div className="search-input-wrap">
              <Search size={17} />
              <input
                type="search"
                placeholder="Shahar yoki joy qidiring..."
                aria-label="Turlarni qidirish"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button type="button" aria-label="Qidiruvni tozalash" onClick={() => setSearch('')}>
                  <X size={15} />
                </button>
              )}
            </div>
            <div className="sort-select-wrap">
              <SlidersHorizontal size={16} />
              <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Saralash tartibi">
                <option value="popular">Ommaboplik bo‘yicha</option>
                <option value="price-asc">Narx: arzon → qimmat</option>
                <option value="price-desc">Narx: qimmat → arzon</option>
                <option value="rating">Eng yuqori baholangan</option>
              </select>
            </div>
          </div>
        </div>

        {hasActiveFilter && (
          <div className="active-filters-row">
            <span>
              {category !== 'all' && `Kategoriya: ${CATEGORIES.find((c) => c.id === category)?.label}`}
              {category !== 'all' && search && ' • '}
              {search && `Qidiruv: “${search}”`}
              {savedOnly && ' • Faqat saqlanganlar'}
            </span>
            <button type="button" onClick={resetFilters}>
              Filtrlarni tozalash <X size={13} />
            </button>
          </div>
        )}

        {filtered.length > 0 ? (
          <div className="tours-grid">
            {filtered.map((tour) => {
              const isFav = favorites.includes(tour.id)
              return (
                <article key={tour.id} className="tour-card" data-tour-id={tour.id}>
                  <div className="tour-card__media" onClick={() => onOpenTour(tour)} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onOpenTour(tour)}>
                    <img src={tour.image} alt={tour.title} loading="lazy" style={{ objectPosition: tour.position }} />
                    <div className="tour-card__media-top">
                      <span className={`badge-pill badge-pill--${tour.badgeTone}`}>{tour.badge}</span>
                      <button
                        type="button"
                        className={`fav-btn ${isFav ? 'is-active' : ''}`}
                        aria-label={isFav ? `${tour.city} turini saqlanganlardan olib tashlash` : `${tour.city} turini saqlash`}
                        aria-pressed={isFav}
                        onClick={(e) => {
                          e.stopPropagation()
                          onToggleFavorite(tour.id)
                        }}
                      >
                        <Heart size={18} fill={isFav ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                    <div className="tour-card__media-bottom">
                      <span className="loc-chip">
                        <MapPin size={13} /> {tour.city}
                      </span>
                      <span className="rating-chip">
                        <Star size={13} fill="currentColor" /> {tour.rating} <small>({tour.reviews})</small>
                      </span>
                    </div>
                  </div>

                  <div className="tour-card__body">
                    <div className="tour-card__meta">
                      <span><Clock size={14} /> {tour.days} kun / {tour.nights} kecha</span>
                      <span><Users size={14} /> {tour.groupSize}</span>
                    </div>
                    <h3 className="tour-card__title">
                      <button type="button" onClick={() => onOpenTour(tour)}>{tour.title}</button>
                    </h3>
                    <p className="tour-card__desc">{tour.short}</p>

                    <div className="tour-includes-mini" aria-label="Turga kiritilgan xizmatlar">
                      <span title="Mehmonxona kiritilgan"><BedDouble size={15} /> Mehmonxona</span>
                      <span title="Nonushta kiritilgan"><UtensilsCrossed size={14} /> Nonushta</span>
                      <span title="Professional gid"><Compass size={14} /> Gid</span>
                    </div>

                    <div className="tour-card__footer">
                      <div className="tour-price">
                        <div className="tour-price__label">Bir kishi uchun</div>
                        <div className="tour-price__value">
                          ${tour.price}<span> dan</span>
                        </div>
                      </div>
                      <div className="tour-card__btns">
                        <button
                          type="button"
                          className="btn-icon-outline"
                          onClick={() => onOpenTour(tour)}
                          aria-label={`${tour.title} — batafsil`}
                          title="Batafsil ko‘rish"
                        >
                          <ArrowUpRight size={19} />
                        </button>
                        <button type="button" className="btn btn-dark btn-sm" onClick={() => onOpenBooking(tour)}>
                          Band qilish
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state__icon">
              <Search size={32} />
            </div>
            <h3>{savedOnly && favorites.length === 0 ? 'Hali saqlangan turlar yo‘q' : 'Sizning so‘rovingiz bo‘yicha tur topilmadi'}</h3>
            <p>
              {savedOnly && favorites.length === 0
                ? 'Yoqtirgan turlaringiz yonidagi yurakchaga bosing — ular shu yerda saqlanib qoladi.'
                : 'Boshqa kalit so‘z kiriting yoki kategoriya filtrlarini o‘zgartirib ko‘ring.'}
            </p>
            <button type="button" className="btn btn-dark" onClick={resetFilters}>
              Barcha turlarni ko‘rsatish
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
