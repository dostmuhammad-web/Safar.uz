import ModalShell from './ModalShell'

const CONTENT = {
  privacy: {
    title: 'Maxfiylik siyosati',
    sections: [
      {
        h: 'Qanday ma’lumotlarni yig‘amiz?',
        p: 'Faqat bandlovni rasmiylashtirish uchun zarur bo‘lgan ma’lumotlar: sizning ism-familiyangiz, aloqa uchun telefon raqamingiz va ixtiyoriy email manzilingiz. Brauzer xotirasida (localStorage) faqat siz saqlagan turlar ro‘yxati va buyurtmalaringiz saqlanadi — ular qurilmangizdan tashqariga yuborilmaydi.',
      },
      {
        h: 'Ma’lumotlardan qanday foydalanamiz?',
        p: 'Yig‘ilgan aloqa ma’lumotlari faqat menejerlarimizning siz bilan bog‘lanishi, tur sanalarini va narxlarini kelishishi uchun ishlatiladi. Uchinchi shaxslarga reklama maqsadida sotilmaydi yoki oshkor qilinmaydi.',
      },
      {
        h: 'Ma’lumotlarni o‘chirish',
        p: 'Siz istalgan vaqtda “Mening buyurtmalarim” bo‘limi orqali buyurtmangizni bekor qilishingiz mumkin. Qo‘shimcha savollar uchun info@safaruz.uz manziliga murojaat qiling.',
      },
    ],
  },
  terms: {
    title: 'Foydalanish shartlari',
    sections: [
      {
        h: 'Bandlov shartlari',
        p: 'Saytdagi narxlarda bitta kishi uchun mo‘ljallangan paket qiymatlari ko‘rsatilgan. Onlayn formani yuborish qat’iy pul o‘tkazmasini talab qilmaydi — bu dastlabki ariza bo‘lib, menejer tasdig‘idan so‘ng bandlov kuchga kiradi.',
      },
      {
        h: 'Bekor qilish va qaytarish qoidalari',
        p: 'Safar boshlanishiga 14 va undan ortiq kun qolganda tur to‘lovi to‘liq miqdorda qaytariladi. 7–14 kun qolganda 50% qaytariladi. Bundan kamroq muddatlarda transport va mehmonxonalar bilan bog‘liq haqiqiy xarajatlar ushlab qolinishi mumkin.',
      },
      {
        h: 'Javobgarlik',
        p: 'SafarUz barcha hamkor mehmonxonalar, gidlar va transport kompaniyalari bilan rasmiy shartnomalar asosida ishlaydi va sayohatchilarning xavfsizligini birinchi o‘ringa qo‘yadi.',
      },
    ],
  },
}

export default function InfoModal({ type, onClose }) {
  const data = CONTENT[type] || CONTENT.terms
  return (
    <ModalShell onClose={onClose} labelledBy="info-modal-title" className="info-modal">
      <h2 id="info-modal-title">{data.title}</h2>
      {data.sections.map((s) => (
        <div key={s.h} className="info-section">
          <h3>{s.h}</h3>
          <p>{s.p}</p>
        </div>
      ))}
      <button type="button" className="btn btn-dark btn-block" onClick={onClose}>Tushunarli</button>
    </ModalShell>
  )
}
