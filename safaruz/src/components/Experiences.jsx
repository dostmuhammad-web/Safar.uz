import { useState } from 'react'
import { ArrowRight, Calendar, CircleCheck, Clock, Sparkles } from 'lucide-react'
import { EXPERIENCES } from '../data/tours'
import { Eyebrow } from './Ornament'

export default function Experiences({ onOpenBooking }) {
  const [activeId, setActiveId] = useState(EXPERIENCES[0].id)
  const active = EXPERIENCES.find((e) => e.id === activeId) || EXPERIENCES[0]

  function handleBook() {
    onOpenBooking({
      id: active.id,
      title: active.title,
      short: active.season,
      days: active.days,
      nights: active.days - 1,
      price: active.price,
      image: active.image,
      position: 'center 40%',
    })
  }

  return (
    <section className="section experiences-section" id="experiences">
      <div className="container">
        <div className="section-head-row">
          <div>
            <Eyebrow>Mavsumiy tajribalar</Eyebrow>
            <h2 className="section-title">Har fasl — o‘ziga xos <em>sehr</em></h2>
            <p className="section-lead">
              O‘zbekistonni to‘g‘ri mavsumda, to‘g‘ri odamlar bilan tanishsangiz, u esda qoladigan his-tuyg‘ularga aylanadi.
            </p>
          </div>
        </div>

        <div className="exp-tabs" role="tablist" aria-label="Mavsumiy tajribalar">
          {EXPERIENCES.map((exp) => (
            <button
              key={exp.id}
              type="button"
              role="tab"
              aria-selected={activeId === exp.id}
              className={`exp-tab ${activeId === exp.id ? 'is-active' : ''}`}
              onClick={() => setActiveId(exp.id)}
            >
              {exp.tab}
            </button>
          ))}
        </div>

        <div className="exp-showcase" key={active.id}>
          <div className="exp-showcase__media">
            <img src={active.image} alt={active.title} style={{ objectPosition: 'center 38%' }} />
            <div className="exp-showcase__season">
              <Sparkles size={15} /> {active.season}
            </div>
          </div>

          <div className="exp-showcase__content">
            <h3>{active.title}</h3>
            <p className="exp-desc">{active.description}</p>

            <div className="exp-items">
              {active.items.map((item, idx) => (
                <div key={item.title} className="exp-item">
                  <span className="exp-item__num">0{idx + 1}</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="exp-showcase__footer">
              <div className="exp-meta-group">
                <div className="exp-meta">
                  <Calendar size={17} />
                  <div>
                    <small>Eng yaxshi vaqt</small>
                    <strong>{active.bestTime}</strong>
                  </div>
                </div>
                <div className="exp-meta">
                  <Clock size={17} />
                  <div>
                    <small>Davomiyligi</small>
                    <strong>{active.days} kun</strong>
                  </div>
                </div>
              </div>

              <div className="exp-cta-row">
                <div className="exp-price">
                  <small>kishi boshiga</small>
                  <strong>${active.price}</strong>
                </div>
                <button type="button" className="btn btn-gold" onClick={handleBook}>
                  Band qilish <ArrowRight size={17} />
                </button>
              </div>
            </div>
            <div className="exp-included-note">
              <CircleCheck size={15} /> Barcha hunarmandchilik va tajriba master-klasslari narxga kiritilgan
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
