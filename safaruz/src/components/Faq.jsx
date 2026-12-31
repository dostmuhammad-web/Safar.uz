import { useState } from 'react'
import { ChevronDown, Mail, MessageCircle, Phone } from 'lucide-react'
import { FAQS } from '../data/tours'
import { Eyebrow } from './Ornament'

export default function Faq({ onOpenConsultation }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="section faq-section" id="faq">
      <div className="container faq-grid">
        <div className="faq-left">
          <Eyebrow>Savol-javob</Eyebrow>
          <h2 className="section-title">Safardan oldingi <em>barcha savollar</em></h2>
          <p className="section-lead">
            Visa, to‘lov yoki mavsum tanlovi bo‘yicha shubhangiz qolsa — bizning mutaxassislarimiz bemalol yordam beradi.
          </p>

          <div className="faq-contact-card">
            <h3>Savolingiz javobsiz qoldimi?</h3>
            <p>Har kuni 09:00 dan 22:00 gacha onlayn menejerlarimiz xizmatingizda.</p>
            <div className="faq-contact-links">
              <a href="tel:+998712007070">
                <Phone size={17} /> +998 71 200 70 70
              </a>
              <a href="mailto:info@safaruz.uz">
                <Mail size={17} /> info@safaruz.uz
              </a>
            </div>
            <button type="button" className="btn btn-gold btn-block" onClick={onOpenConsultation}>
              <MessageCircle size={17} /> Bepul maslahat uchun so‘rov qoldirish
            </button>
          </div>
        </div>

        <div className="faq-list">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={item.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${idx}`}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                >
                  <span>{item.q}</span>
                  <span className="faq-chevron">
                    <ChevronDown size={19} />
                  </span>
                </button>
                {isOpen && (
                  <div className="faq-answer" id={`faq-panel-${idx}`}>
                    <p>{item.a}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
