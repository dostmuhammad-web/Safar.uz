import { useState } from 'react'
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react'
import { Logo, StarMotif } from './Ornament'

export default function Footer({ onOpenInfo, showToast }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  function handleSubscribe(e) {
    e.preventDefault()
    const trimmed = email.trim()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Iltimos, to‘g‘ri email manzilini kiriting')
      return
    }
    setError('')
    setEmail('')
    showToast(`${trimmed} manzili chegirma xabarlari ro‘yxatiga qo‘shildi!`, 'success')
  }

  return (
    <footer className="footer">
      <div className="footer-cta-band">
        <img src="/images/registan-night.jpg" alt="" className="footer-cta-bg" loading="lazy" />
        <div className="footer-cta-overlay" />
        <div className="container footer-cta-inner">
          <div>
            <div className="eyebrow eyebrow--light">
              <StarMotif size={16} /> Keyingi sarguzasht
            </div>
            <h2>Orzuyingizdagi safarni <em>kechiktirmang</em></h2>
            <p>Maxsus chegirmalar, yangi marshrutlar va sayohat ilhomi haqida ilk bo‘lib xabardor bo‘ling.</p>
          </div>
          <form className="newsletter-form" onSubmit={handleSubscribe} noValidate>
            <div className="newsletter-row">
              <input
                type="email"
                placeholder="Email manzilingizni kiriting"
                aria-label="Email manzilingiz"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError('')
                }}
              />
              <button type="submit" className="btn btn-gold">
                Obuna bo‘lish <ArrowRight size={17} />
              </button>
            </div>
            {error && <p className="newsletter-error">{error}</p>}
            {!error && <small>Spam yubormaymiz. Istagan vaqtda obunani bekor qilishingiz mumkin.</small>}
          </form>
        </div>
      </div>

      <div className="container footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>
            O‘zbekiston bo‘ylab premium turlar va shaxsiy marshrutlar. Mahalliy ruh, jahon darajasidagi xizmat sifati.
          </p>
          <div className="payment-badges" aria-label="To‘lov tizimlari">
            <span>VISA</span>
            <span>Mastercard</span>
            <span>Uzcard</span>
            <span>HUMO</span>
          </div>
        </div>

        <div className="footer-col">
          <h4>Yo‘nalishlar</h4>
          <a href="#destinations">Samarqand turlari</a>
          <a href="#destinations">Buxoro va Xiva</a>
          <a href="#builder">Individual marshrutlar</a>
          <a href="#experiences">Mavsumiy tajribalar</a>
        </div>

        <div className="footer-col">
          <h4>Kompaniya</h4>
          <a href="#about">Biz haqimizda</a>
          <a href="#reviews">Mijozlar sharhlari</a>
          <a href="#faq">Savol-javob</a>
          <button type="button" onClick={() => onOpenInfo('privacy')}>Maxfiylik siyosati</button>
        </div>

        <div className="footer-col footer-contacts">
          <h4>Biz bilan aloqa</h4>
          <a href="tel:+998712007070"><Phone size={16} /> +998 71 200 70 70</a>
          <a href="mailto:info@safaruz.uz"><Mail size={16} /> info@safaruz.uz</a>
          <p><MapPin size={16} /> Toshkent sh., Amir Temur ko‘chasi, 108</p>
          <span className="footer-hours">Har kuni: 09:00 — 22:00 (UTC+5)</span>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} SafarUz. Barcha huquqlar himoyalangan.</p>
        <div>
          <button type="button" onClick={() => onOpenInfo('privacy')}>Maxfiylik</button>
          <button type="button" onClick={() => onOpenInfo('terms')}>Foydalanish shartlari</button>
        </div>
      </div>
    </footer>
  )
}
