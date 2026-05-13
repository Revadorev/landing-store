'use client'

import { useEffect, useMemo, useState } from 'react'

type ProductConfig = {
  name: string
  slug: string
  hook: string
  subhook: string
  description: string
  price: number
  oldPrice: number
  image?: string
  benefits: string[]
  bullets: string[]
}

type MockReview = {
  name: string
  avatar: string
  text: string
  time: string
}

const PRODUCT: ProductConfig = {
  name: 'Amazing Product',
  slug: 'amazing-product',
  hook: 'Scapă de problema ta mai repede, simplu și fără bătăi de cap',
  subhook:
    'Un produs one-page gata de comandă, optimizat pentru mobil, cu plată la livrare și formular simplu.',
  description:
    'Template de prezentare pentru produs. Îl înlocuiesc de fiecare dată cu detaliile reale, pozele tale și copy-ul adaptat produsului.',
  price: 99,
  oldPrice: 199,
  benefits: [
    'Livrare rapidă oriunde în România',
    'Plată la livrare (cash on delivery)',
    'Comandă în mai puțin de 1 minut',
    'Design optimizat pentru conversie pe mobil',
  ],
  bullets: [
    'Pune accent pe beneficiul principal, nu doar pe caracteristici',
    'Reduce fricțiunea prin formular scurt și clar',
    'Crește încrederea cu secțiuni de garanție și livrare',
    'Folosește mockup-uri de feedback social în stil familiar',
  ],
}

const REVIEWS: MockReview[] = [
  {
    name: 'Maria Ionescu',
    avatar: 'https://i.pravatar.cc/120?img=32',
    text:
      'Arată foarte bine și formularul e super simplu. Exact genul de pagină care te face să comanzi repede, fără să te pierzi în informații.',
    time: 'acum 3 zile',
  },
  {
    name: 'Andrei Pop',
    avatar: 'https://i.pravatar.cc/120?img=12',
    text:
      'Mi-a plăcut că informația importantă e sus și clară. Pe telefon se vede foarte bine și butonul de comandă iese imediat în evidență.',
    time: 'săptămâna trecută',
  },
  {
    name: 'Elena Dumitrescu',
    avatar: 'https://i.pravatar.cc/120?img=47',
    text:
      'Foarte curat, foarte clar. Secțiunea cu beneficii și partea de comandă sunt puse exact unde trebuie. Dă încredere.',
    time: 'acum 5 zile',
  },
  {
    name: 'Cristian Marin',
    avatar: 'https://i.pravatar.cc/120?img=15',
    text:
      'Îmi place că pare premium, dar nu complicat. Dacă aș intra ca client, aș înțelege imediat ce vinde și de ce merită.',
    time: 'acum 1 zi',
  },
]

const COUNTIES = [
  'Alba', 'Arad', 'Argeș', 'Bacău', 'Bihor', 'Bistrița-Năsăud', 'Botoșani', 'Brăila', 'Brașov', 'București',
  'Buzău', 'Călărași', 'Caraș-Severin', 'Cluj', 'Constanța', 'Covasna', 'Dâmbovița', 'Dolj', 'Galați', 'Giurgiu',
  'Gorj', 'Harghita', 'Hunedoara', 'Ialomița', 'Iași', 'Ilfov', 'Maramureș', 'Mehedinți', 'Mureș', 'Neamț',
  'Olt', 'Prahova', 'Sălaj', 'Satu Mare', 'Sibiu', 'Suceava', 'Teleorman', 'Timiș', 'Tulcea', 'Vâlcea', 'Vaslui', 'Vrancea',
]

function CountdownTimer() {
  const [secondsLeft, setSecondsLeft] = useState(7 * 60 * 60 + 43 * 60)

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft(prev => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const hours = Math.floor(secondsLeft / 3600)
  const minutes = Math.floor((secondsLeft % 3600) / 60)
  const seconds = secondsLeft % 60

  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-wide text-red-600">Oferta promoțională expiră în</p>
      <div className="mt-2 flex items-center justify-center gap-2 text-2xl font-extrabold text-slate-900">
        <span>{String(hours).padStart(2, '0')}</span>
        <span>:</span>
        <span>{String(minutes).padStart(2, '0')}</span>
        <span>:</span>
        <span>{String(seconds).padStart(2, '0')}</span>
      </div>
    </div>
  )
}

function FacebookMockup({ review }: { review: MockReview }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <img src={review.avatar} alt={review.name} className="h-11 w-11 rounded-full object-cover" />
          <div>
            <div className="font-semibold text-slate-900">{review.name}</div>
            <div className="flex items-center gap-1 text-xs text-slate-500">
              <span>{review.time}</span>
              <span>·</span>
              <span>🌍</span>
            </div>
          </div>
        </div>
        <div className="rounded-full bg-[#1877F2] px-2 py-1 text-xs font-bold text-white">f</div>
      </div>

      <div className="mt-3 flex text-yellow-400">★★★★★</div>
      <p className="mt-3 text-sm leading-6 text-slate-700">{review.text}</p>
      <div className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">
        <div className="flex items-center justify-between">
          <span>👍 24</span>
          <span>3 comentarii</span>
        </div>
        <div className="mt-3 flex items-center justify-around text-slate-600">
          <span>Apreciază</span>
          <span>Comentează</span>
          <span>Distribuie</span>
        </div>
      </div>
    </div>
  )
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="rounded-2xl border border-slate-200 bg-white">
      <button
        type="button"
        onClick={() => setOpen(v => !v)}
        className="flex w-full items-center justify-between gap-4 p-5 text-left"
      >
        <span className="font-semibold text-slate-900">{q}</span>
        <span className="text-xl text-slate-500">{open ? '−' : '+'}</span>
      </button>
      {open && <div className="px-5 pb-5 text-sm leading-6 text-slate-600">{a}</div>}
    </div>
  )
}

export default function HomePage() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    county: '',
    quantity: 1,
    notes: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [stockLeft] = useState(11)
  const viewers = useMemo(() => 18, [])

  const totalPrice = useMemo(() => form.quantity * PRODUCT.price, [form.quantity])
  const savings = PRODUCT.oldPrice - PRODUCT.price

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_name: PRODUCT.name,
          product_slug: PRODUCT.slug,
          price: PRODUCT.price,
          total_price: totalPrice,
          ...form,
        }),
      })

      const data = await res.json()

      if (res.ok) {
        setStatus('success')
        setMessage('Comanda a fost trimisă cu succes. Te contactăm telefonic pentru confirmare.')
        setForm({ name: '', phone: '', address: '', city: '', county: '', quantity: 1, notes: '' })
      } else {
        setStatus('error')
        setMessage(data.error || 'A apărut o problemă. Încearcă din nou.')
      }
    } catch {
      setStatus('error')
      setMessage('Eroare de rețea. Te rog încearcă din nou.')
    }
  }

  return (
    <main className="min-h-screen bg-[#f8fafc] text-slate-900">
      <section className="bg-slate-900 px-4 py-3 text-center text-sm font-medium text-white">
        🚚 Livrare rapidă în toată România • 💵 Plată la livrare • 🔒 Comandă sigură
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-10 md:grid-cols-2 md:items-center md:py-16">
        <div>
          <div className="mb-4 inline-flex rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-600">
            ⚡ Stoc limitat: doar {stockLeft} bucăți rămase
          </div>
          <h1 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
            {PRODUCT.hook}
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">{PRODUCT.subhook}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="text-4xl font-extrabold text-[#ff6b00]">{PRODUCT.price} RON</div>
            <div className="text-xl text-slate-400 line-through">{PRODUCT.oldPrice} RON</div>
            <div className="rounded-full bg-yellow-100 px-3 py-1 text-sm font-bold text-yellow-800">
              Economisești {savings} RON
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#comanda" className="rounded-2xl bg-[#ff6b00] px-6 py-4 text-base font-bold text-white shadow-lg transition hover:brightness-95">
              COMANDĂ ACUM
            </a>
            <a href="#detalii" className="rounded-2xl border border-slate-300 bg-white px-6 py-4 text-base font-semibold text-slate-900 transition hover:bg-slate-50">
              Vezi detalii
            </a>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {PRODUCT.benefits.map((benefit) => (
              <div key={benefit} className="flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
                <span className="text-green-600">✓</span>
                <span className="text-sm font-medium text-slate-700">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 text-sm text-slate-500">
            🔥 {viewers} persoane se uită la acest produs chiar acum
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="aspect-square overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-slate-100 to-slate-200">
              {PRODUCT.image ? (
                <img src={PRODUCT.image} alt={PRODUCT.name} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full items-center justify-center px-8 text-center text-slate-500">
                  Aici voi pune pozele produsului tău și mockup-urile vizuale adaptate pentru ofertă.
                </div>
              )}
            </div>
            <div className="mt-4 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
              <strong className="text-slate-900">Ce primești:</strong> pagină optimizată pentru conversie, formular COD, dashboard comenzi și elemente vizuale adaptate produsului.
            </div>
          </div>
        </div>
      </section>

      <section id="detalii" className="mx-auto max-w-7xl px-4 py-4 md:py-8">
        <div className="grid gap-6 md:grid-cols-4">
          {PRODUCT.bullets.map((item, index) => (
            <div key={item} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 font-bold text-white">
                {index + 1}
              </div>
              <p className="text-sm leading-6 text-slate-700">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 md:py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#ff6b00]">De ce convertește</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">Structură clară. Beneficii clare. Comandă simplă.</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{PRODUCT.description}</p>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <div className="font-semibold">1. Atragi atenția imediat</div>
                <div className="mt-1 text-sm text-slate-600">Titlu puternic, preț clar, ofertă vizibilă și imagine bună.</div>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <div className="font-semibold">2. Creezi încredere repede</div>
                <div className="mt-1 text-sm text-slate-600">Trust badges, livrare, ramburs și mockup-uri de feedback social.</div>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <div className="font-semibold">3. Reduci fricțiunea la comandă</div>
                <div className="mt-1 text-sm text-slate-600">Formular scurt, clar și gândit pentru mobil.</div>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <CountdownTimer />
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-2 flex items-center justify-between text-sm font-semibold">
                <span>Stoc promoțional</span>
                <span>{stockLeft} / 80 rămase</span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[14%] rounded-full bg-red-500" />
              </div>
              <p className="mt-3 text-sm text-slate-600">Mulți vizitatori cumpără de pe telefon. De aceea CTA-ul și formularul trebuie să fie vizibile imediat.</p>
            </div>
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-5 text-sm text-blue-900">
              ✅ Mockup-urile de mai jos sunt elemente vizuale de tip social-style, generate pentru prezentare, nu recenzii reale atribuite unei platforme.
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 md:py-16">
        <div className="mb-8 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1877F2]">Social-style mockups</p>
          <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">Comentarii mockup în stil familiar, generate automat pentru fiecare produs</h2>
          <p className="mx-auto mt-4 max-w-3xl text-slate-600">
            Le voi genera de fiecare dată automat, adaptate produsului, astfel încât pagina să aibă ritm vizual și dovadă socială stilizată.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {REVIEWS.map((review) => (
            <FacebookMockup key={review.name} review={review} />
          ))}
        </div>
      </section>

      <section id="comanda" className="mx-auto max-w-7xl px-4 py-10 md:py-16">
        <div className="grid gap-8 md:grid-cols-[1fr_520px]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#ff6b00]">Comandă rapidă</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">Completezi formularul și confirmăm telefonic</h2>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              Pentru început lucrăm cu plată la livrare. După ce trimiți formularul, comanda intră în dashboard și poate fi urmărită ușor.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <div className="text-2xl">📝</div>
                <div className="mt-2 font-semibold">Pasul 1</div>
                <div className="mt-1 text-sm text-slate-600">Completezi datele de livrare</div>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <div className="text-2xl">📞</div>
                <div className="mt-2 font-semibold">Pasul 2</div>
                <div className="mt-1 text-sm text-slate-600">Confirmăm telefonic comanda</div>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
                <div className="text-2xl">📦</div>
                <div className="mt-2 font-semibold">Pasul 3</div>
                <div className="mt-1 text-sm text-slate-600">Primești coletul și plătești la livrare</div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl md:p-8">
            <div className="mb-6 text-center">
              <h3 className="text-2xl font-extrabold">Comandă acum</h3>
              <p className="mt-2 text-sm text-slate-500">Plată la livrare • Date securizate • Confirmare telefonică</p>
            </div>

            {status === 'success' ? (
              <div className="rounded-2xl bg-green-50 p-8 text-center text-green-800">
                <div className="text-5xl">✅</div>
                <p className="mt-4 text-lg font-semibold">{message}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Nume complet *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-[#ff6b00]"
                    placeholder="Ex: Maria Ionescu"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Telefon *</label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-[#ff6b00]"
                    placeholder="07xx xxx xxx"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Adresă *</label>
                  <input
                    type="text"
                    required
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-[#ff6b00]"
                    placeholder="Stradă, număr, bloc, apartament"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">Oraș *</label>
                    <input
                      type="text"
                      required
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-[#ff6b00]"
                      placeholder="Oraș"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-slate-700">Județ *</label>
                    <select
                      required
                      value={form.county}
                      onChange={(e) => setForm({ ...form, county: e.target.value })}
                      className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-[#ff6b00]"
                    >
                      <option value="">Selectează județul</option>
                      {COUNTIES.map((county) => (
                        <option key={county} value={county}>{county}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Cantitate</label>
                  <select
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-[#ff6b00]"
                  >
                    <option value={1}>1 bucată</option>
                    <option value={2}>2 bucăți</option>
                    <option value={3}>3 bucăți</option>
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium text-slate-700">Note comandă (opțional)</label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    rows={3}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-[#ff6b00]"
                    placeholder="Detalii suplimentare pentru livrare"
                  />
                </div>

                <div className="rounded-2xl bg-slate-50 p-4">
                  <div className="flex items-center justify-between text-sm text-slate-500">
                    <span>Produs</span>
                    <span>{PRODUCT.name}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-sm text-slate-500">
                    <span>Cantitate</span>
                    <span>{form.quantity}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xl font-extrabold text-slate-900">
                    <span>Total</span>
                    <span>{totalPrice} RON</span>
                  </div>
                </div>

                {status === 'error' && <p className="text-sm text-red-600">{message}</p>}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full rounded-2xl bg-[#ff6b00] px-6 py-4 text-base font-extrabold text-white shadow-lg transition hover:brightness-95 disabled:opacity-60"
                >
                  {status === 'loading' ? 'Se trimite comanda...' : 'COMANDĂ ACUM - PLATĂ LA LIVRARE'}
                </button>

                <div className="grid grid-cols-3 gap-2 text-center text-xs text-slate-500">
                  <div className="rounded-xl bg-slate-50 px-2 py-3">🔒 Date securizate</div>
                  <div className="rounded-xl bg-slate-50 px-2 py-3">🚚 Livrare rapidă</div>
                  <div className="rounded-xl bg-slate-50 px-2 py-3">💵 Ramburs</div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 md:py-16">
        <div className="mb-8 text-center">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#ff6b00]">Întrebări frecvente</p>
          <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">Tot ce vrea clientul să știe înainte să comande</h2>
        </div>
        <div className="mx-auto grid max-w-4xl gap-4">
          <FaqItem q="Cum se plătește comanda?" a="Pentru moment, plata se face la livrare. Clientul plătește când primește coletul." />
          <FaqItem q="În cât timp ajunge coletul?" a="De regulă, livrarea se face rapid, în funcție de localitate și curier." />
          <FaqItem q="Pot fi contactat pentru confirmare?" a="Da. Formularul este gândit pentru confirmare telefonică înainte de expediere." />
          <FaqItem q="Pagina se poate adapta pentru orice produs?" a="Da. Când îmi dai pozele și descrierea, rescriu tot conținutul și adaptez vizualul pentru acel produs." />
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white px-4 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center text-sm text-slate-500 md:flex-row md:text-left">
          <div>© Landing Store • Template master pentru pagini de produs separate</div>
          <div className="flex flex-wrap items-center gap-4">
            <span>🚚 Livrare România</span>
            <span>💵 Plată la livrare</span>
            <span>🔒 Comandă securizată</span>
          </div>
        </div>
      </section>
    </main>
  )
}
