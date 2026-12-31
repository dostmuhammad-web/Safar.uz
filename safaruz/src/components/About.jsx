import { Award, Headphones, ShieldCheck, Users } from 'lucide-react'
import { Eyebrow, StarMotif } from './Ornament'

const MARQUEE_CITIES = [
  'Samarqand',
  'Buxoro',
  'Xiva',
  'Toshkent',
  'Qizilqum',
  'Chimgan',
  'Farg‘ona vodiysi',
  'Aral dengizi',
]

const FEATURES = [
  {
    icon: Users,
    title: 'Mahalliy professional gidlar',
    text: 'Tarix va madaniyatni chuqur biladigan, sertifikatlangan mahalliy yetakchilar.',
  },
  {
    icon: ShieldCheck,
    title: 'Shaffof va xavfsiz to‘lov',
    text: 'Hech qanday yashirin to‘lovlar yo‘q. 14 kun oldin bepul bekor qilish kafolati.',
  },
  {
    icon: Award,
    title: 'Tanlangan mehmonxonalar',
    text: 'Tarixiy markazlardagi eng qulay boutique va premium mehmonxonalar.',
  },
  {
    icon: Headphones,
    title: '24/7 shaxsiy kuzatuv',
    text: 'Safar davomida har qanday savolga onlayn va telefon orqali tezkor javob.',
  },
]

export default function About() {
  return (
    <>
      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE_CITIES, ...MARQUEE_CITIES, ...MARQUEE_CITIES, ...MARQUEE_CITIES].map((city, i) => (
            <span key={i} className="marquee-item">
              {city}
              <StarMotif size={16} />
            </span>
          ))}
        </div>
      </div>

      <section className="section about-section" id="about">
        <div className="container about-grid">
          <div className="about-media">
            <div className="about-media__main">
              <img src="/images/khiva.jpg" alt="Xiva — Ichon qal’a ko‘kalamzor minorasi" loading="lazy" />
            </div>
            <div className="about-media__sub">
              <img src="/images/ceramics.jpg" alt="Gi‘jduvon keramika ustaxonasi" loading="lazy" />
            </div>
            <div className="about-media__badge">
              <strong>12</strong>
              <span>yillik<br />tajriba</span>
            </div>
            <div className="about-media__ornament" aria-hidden="true">
              <StarMotif size={86} strokeWidth={0.8} />
            </div>
          </div>

          <div className="about-content">
            <Eyebrow>Biz haqimizda • Mahalliy ruh</Eyebrow>
            <h2 className="section-title">
              Biz shunchaki tur sotmaymiz — <em>O‘zbekiston hikoyasini so‘zlaymiz.</em>
            </h2>
            <p className="section-lead">
              SafarUz 2014 yildan buyon sayohatchilarni oddiy turist emas, mehmon sifatida qabul qilishga intiladi. Bizning marshrutlarimiz katalog manzillaridan tashqariga chiqib, haqiqiy mahalliy hayot, usta odamlar va tilga tushadigan tuyg‘ular bilan boyitilgan.
            </p>

            <div className="about-features">
              {FEATURES.map((f) => {
                const Icon = f.icon
                return (
                  <div key={f.title} className="about-feature">
                    <div className="about-feature__icon">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3>{f.title}</h3>
                      <p>{f.text}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="about-signature">
              <div className="about-signature__avatar">SR</div>
              <div>
                <p className="about-signature__quote">“Mehmon bizda tangri in’omi — bu har bir safarda bizning ustuvor tamoyilimizdir.”</p>
                <p className="about-signature__author">Sardor Rahimov — SafarUz asoschisi</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
