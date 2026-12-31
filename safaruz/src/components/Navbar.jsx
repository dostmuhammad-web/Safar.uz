import { useEffect, useState } from 'react'
import { Heart, Luggage, Menu, Phone, Sparkles, X } from 'lucide-react'
import { Logo } from './Ornament'

const NAV_LINKS = [
  { href: '#destinations', label: 'Yo‘nalishlar' },
  { href: '#builder', label: 'Safar konstruktori' },
  { href: '#experiences', label: 'Tajribalar' },
  { href: '#reviews', label: 'Sharhlar' },
  { href: '#faq', label: 'Savol-javob' },
]

export default function Navbar({ savedCount, bookingsCount, onOpenSaved, onOpenBookings, onOpenBooking }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [topbarOpen, setTopbarOpen] = useState(true)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {topbarOpen && (
        <div className="topbar">
          <div className="container topbar__inner">
            <div className="topbar__promo">
              <Sparkles size={14} />
              <span>2027 bahorgi turlarga oldindan yozilsangiz — <strong>15% chegirma</strong></span>
              <a href="#builder">Hozir foydalanish</a>
            </div>
            <div className="topbar__right">
              <a href="tel:+998712007070" className="topbar__phone">
                <Phone size={13} /> +998 71 200 70 70
              </a>
              <button
                type="button"
                className="topbar__close"
                aria-label="E’lonni yopish"
                onClick={() => setTopbarOpen(false)}
              >
                <X size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
      <header className={`nav-wrap ${scrolled || menuOpen ? 'is-scrolled' : ''}`}>
        <div className="container nav-inner">
          <a href="#top" className="nav-logo-link" aria-label="SafarUz bosh sahifa" onClick={() => setMenuOpen(false)}>
            <Logo />
          </a>

          <nav className="nav-links" aria-label="Asosiy menyu">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="nav-icon-btn"
              onClick={onOpenSaved}
              aria-label={`Saqlangan turlar (${savedCount})`}
              title="Saqlangan turlar"
            >
              <Heart size={20} className={savedCount > 0 ? 'icon-filled' : ''} />
              {savedCount > 0 && <span className="nav-badge">{savedCount}</span>}
            </button>
            <button
              type="button"
              className="nav-icon-btn"
              onClick={onOpenBookings}
              aria-label={`Mening buyurtmalarim (${bookingsCount})`}
              title="Mening buyurtmalarim"
            >
              <Luggage size={20} />
              {bookingsCount > 0 && <span className="nav-badge nav-badge--teal">{bookingsCount}</span>}
            </button>
            <button type="button" className="btn btn-gold nav-cta" onClick={() => onOpenBooking()}>
              Band qilish
            </button>
            <button
              type="button"
              className="nav-burger"
              aria-label={menuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mobile-menu">
            <div className="container mobile-menu__inner">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                className="btn btn-gold btn-block"
                onClick={() => {
                  setMenuOpen(false)
                  onOpenBooking()
                }}
              >
                Safarni band qilish
              </button>
            </div>
          </div>
        )}
      </header>
    </>
  )
}
