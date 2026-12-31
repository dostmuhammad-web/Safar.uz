import { useCallback, useEffect, useState } from 'react'
import { ArrowUp, CircleCheck, Info } from 'lucide-react'
import { TOURS } from './data/tours'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Destinations from './components/Destinations'
import TripBuilder from './components/TripBuilder'
import Experiences from './components/Experiences'
import Testimonials from './components/Testimonials'
import Faq from './components/Faq'
import Footer from './components/Footer'
import TourModal from './components/TourModal'
import BookingModal from './components/BookingModal'
import ListsModal from './components/ListsModal'
import InfoModal from './components/InfoModal'

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export default function App() {
  const [favorites, setFavorites] = useState(() => readStorage('safaruz_favorites', []))
  const [bookings, setBookings] = useState(() => readStorage('safaruz_bookings', []))

  const [category, setCategory] = useState('all')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('popular')
  const [savedOnly, setSavedOnly] = useState(false)
  const [preferredDate, setPreferredDate] = useState('')
  const [preferredGuests, setPreferredGuests] = useState(2)

  const [modal, setModal] = useState(null)
  const [toasts, setToasts] = useState([])
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem('safaruz_favorites', JSON.stringify(favorites))
    } catch {
      // ignore storage quota errors
    }
  }, [favorites])

  useEffect(() => {
    try {
      localStorage.setItem('safaruz_bookings', JSON.stringify(bookings))
    } catch {
      // ignore storage quota errors
    }
  }, [bookings])

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const showToast = useCallback((text, tone = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3800)
  }, [])

  const closeModal = useCallback(() => setModal(null), [])

  function handleToggleFavorite(id) {
    const exists = favorites.includes(id)
    const tour = TOURS.find((t) => t.id === id)
    setFavorites((prev) => (exists ? prev.filter((x) => x !== id) : [...prev, id]))
    showToast(
      exists ? `${tour?.city || 'Tur'} saqlanganlardan olib tashlandi` : `${tour?.city || 'Tur'} saqlanganlarga qo‘shildi`,
      exists ? 'info' : 'success',
    )
  }

  function handleQuickSearch({ dest, date, guests }) {
    setPreferredDate(date)
    setPreferredGuests(guests)
    if (dest === 'all') {
      setCategory('all')
      setSearch('')
      setSavedOnly(false)
      showToast('Barcha yo‘nalishlar va siz tanlagan sana bo‘yicha turlar ko‘rsatildi', 'info')
    } else {
      const tour = TOURS.find((t) => t.id === dest)
      setCategory('all')
      setSavedOnly(false)
      setSearch(tour ? tour.city : '')
      showToast(`Siz uchun ${tour?.city || ''} yo‘nalishi saralandi`, 'success')
    }
    setTimeout(() => {
      document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
  }

  function handleBookCustom(payload) {
    setModal({ type: 'booking', item: payload })
  }

  function openBooking(item) {
    if (item) {
      setModal({ type: 'booking', item, allowSwitch: false })
    } else {
      setModal({ type: 'booking', item: TOURS[0], allowSwitch: true })
    }
  }

  function handleSubmitBooking(booking) {
    setBookings((prev) => [booking, ...prev])
  }

  function handleCancelBooking(id) {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'cancelled' } : b)))
    showToast('Buyurtma bekor qilindi', 'info')
  }

  function browseToursAndClose() {
    closeModal()
    setTimeout(() => {
      document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
  }

  const activeBookingsCount = bookings.filter((b) => b.status !== 'cancelled').length

  return (
    <div className="app-shell">
      <Navbar
        savedCount={favorites.length}
        bookingsCount={activeBookingsCount}
        onOpenSaved={() => setModal({ type: 'lists', tab: 'saved' })}
        onOpenBookings={() => setModal({ type: 'lists', tab: 'bookings' })}
        onOpenBooking={() => openBooking()}
      />

      <main>
        <Hero onOpenTour={(tour) => setModal({ type: 'tour', tour })} onOpenBooking={openBooking} onQuickSearch={handleQuickSearch} />
        <About />
        <Destinations
          category={category}
          setCategory={setCategory}
          search={search}
          setSearch={setSearch}
          sort={sort}
          setSort={setSort}
          savedOnly={savedOnly}
          setSavedOnly={setSavedOnly}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onOpenTour={(tour) => setModal({ type: 'tour', tour })}
          onOpenBooking={openBooking}
        />
        <TripBuilder onBookCustom={handleBookCustom} showToast={showToast} />
        <Experiences onOpenBooking={openBooking} />
        <Testimonials />
        <Faq
          onOpenConsultation={() =>
            setModal({
              type: 'booking',
              item: {
                id: 'consult',
                title: 'Bepul sayohat maslahati',
                short: 'Mutaxassisimiz qo‘ng‘iroq qilib, sizga eng mos marshrutni tanlashda yordam beradi.',
                price: 0,
                image: '/images/registan-night.jpg',
              },
            })
          }
        />
      </main>

      <Footer onOpenInfo={(infoType) => setModal({ type: 'info', infoType })} showToast={showToast} />

      {modal?.type === 'tour' && (
        <TourModal
          tour={modal.tour}
          onClose={closeModal}
          onBook={(tour, opts) =>
            setModal({ type: 'booking', item: tour, initialDate: opts.date, initialGuests: opts.guests, allowSwitch: false })
          }
          isFavorite={favorites.includes(modal.tour.id)}
          onToggleFavorite={handleToggleFavorite}
        />
      )}

      {modal?.type === 'booking' && (
        <BookingModal
          key={`${modal.item?.id || 'default'}-${modal.allowSwitch ? 'sw' : 'fix'}`}
          item={modal.item}
          allowSwitch={modal.allowSwitch}
          initialDate={modal.initialDate || preferredDate}
          initialGuests={modal.initialGuests || preferredGuests}
          onClose={closeModal}
          onSubmitBooking={handleSubmitBooking}
          onViewBookings={() => setModal({ type: 'lists', tab: 'bookings' })}
          showToast={showToast}
        />
      )}

      {modal?.type === 'lists' && (
        <ListsModal
          initialTab={modal.tab}
          tours={TOURS}
          favorites={favorites}
          bookings={bookings}
          onToggleFavorite={handleToggleFavorite}
          onCancelBooking={handleCancelBooking}
          onOpenTour={(tour) => setModal({ type: 'tour', tour })}
          onBookTour={(tour) => setModal({ type: 'booking', item: tour, allowSwitch: false })}
          onClose={closeModal}
          onBrowseTours={browseToursAndClose}
        />
      )}

      {modal?.type === 'info' && <InfoModal type={modal.infoType} onClose={closeModal} />}

      <div className="toast-stack" aria-live="polite" aria-atomic="false">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast--${t.tone}`} role="status">
            {t.tone === 'success' ? <CircleCheck size={19} /> : <Info size={19} />}
            <span>{t.text}</span>
          </div>
        ))}
      </div>

      {showTop && (
        <button
          type="button"
          className="back-to-top"
          aria-label="Yuqoriga qaytish"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  )
}
