import { useEffect, useState } from 'react'
import useAuth from '../hooks/useAuth'
import { getStores, getAvailableSlots, createStoreBooking, getStoreBookings, cancelStoreBooking } from '../api/storeVisitApi'
import { getApiError } from '../api/httpClient'
import { outlineDarkButton, primaryButton } from '../utils/uiStyles'

const OPEN_TIME = '10:00'
const CLOSE_TIME = '21:00'
const MAX_DAYS_AHEAD = 90
const storeIdOf = (o) => o.storeId ?? o.id
const slotIdOf = (o) => o.slotId ?? o.id
const bookingIdOf = (o) => o.bookingId ?? o.id
const list = (data) => (Array.isArray(data) ? data : data?.items || data?.content || [])
const hhmm = (t) => (typeof t === 'string' ? t.slice(0, 5) : '')
const formatTime = (t) => {
  const [hour, minute] = hhmm(t).split(':').map(Number)
  if (Number.isNaN(hour)) return ''
  return `${hour % 12 || 12}:${String(minute).padStart(2, '0')} ${hour < 12 ? 'AM' : 'PM'}`
}
const slotLabel = (s) => {
  const day = s.visitDate ?? s.slotDate ?? s.date
  const time = s.startTime ? `${formatTime(s.startTime)} to ${formatTime(s.endTime)}` : ''
  return s.label ?? [day, time].filter(Boolean).join(', ')
}
const dateText = (daysFromToday) => {
  const day = new Date()
  day.setDate(day.getDate() + daysFromToday)
  return day.toLocaleDateString('en-CA')
}
const isWithinHours = (slot, store) => {
  const start = hhmm(slot.startTime)
  const end = hhmm(slot.endTime)
  if (!start || !end) return true
  return start >= (hhmm(store?.openingTime) || OPEN_TIME) && end <= (hhmm(store?.closingTime) || CLOSE_TIME)
}
const field = 'mt-1.5 w-full rounded-sm border border-[#d6d2c0] px-4 py-3 outline-none focus:border-forest-900 focus:ring-[3px] focus:ring-gold-400/40'

function StorePage() {
  const { user } = useAuth()
  const userId = user?.userId ?? user?.id
  const [stores, setStores] = useState([])
  const [slots, setSlots] = useState([])
  const [bookings, setBookings] = useState([])
  const [storeId, setStoreId] = useState('')
  const [date, setDate] = useState('')
  const [slotId, setSlotId] = useState('')
  const [name, setName] = useState(user?.fullName || '')
  const [phone, setPhone] = useState(user?.phone || '')
  const [msg, setMsg] = useState({ type: '', text: '' })
  const [loading, setLoading] = useState(true)

  const loadBookings = () => getStoreBookings(userId).then((d) => setBookings(list(d))).catch(() => setBookings([]))

  useEffect(() => {
    getStores()
      .then((d) => { const l = list(d); setStores(l); if (l[0]) setStoreId(String(storeIdOf(l[0]))) })
      .catch((e) => setMsg({ type: 'error', text: getApiError(e, 'Could not load stores.') }))
      .finally(() => setLoading(false))
    loadBookings()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!storeId) return
    let cancelled = false
    getAvailableSlots(storeId, date)
      .then((d) => { if (!cancelled) setSlots(list(d)) })
      .catch(() => { if (!cancelled) setSlots([]) })
    return () => { cancelled = true }
  }, [storeId, date])

  const submit = async (e) => {
    e.preventDefault()
    if (!slotId) return setMsg({ type: 'error', text: 'Choose a time slot.' })
    const chosen = slots.find((s) => String(slotIdOf(s)) === String(slotId))
    if (chosen && !isWithinHours(chosen, store)) return setMsg({ type: 'error', text: `Visits are possible only between ${formatTime(openTime)} and ${formatTime(closeTime)}.` })
    if (!name.trim() || !/^\d{10}$/.test(phone)) return setMsg({ type: 'error', text: 'Enter your name and a 10-digit phone number.' })
    try {
      await createStoreBooking(userId, { storeId: Number(storeId), slotId: Number(slotId), customerName: name.trim(), phone })
      setMsg({ type: 'ok', text: 'Visit booked. We will see you at the store.' })
      setSlotId('')
      loadBookings()
    } catch (err) {
      setMsg({ type: 'error', text: getApiError(err, 'Could not book this slot.') })
    }
  }

  const cancel = async (id) => {
    try { await cancelStoreBooking(userId, id); loadBookings() }
    catch (err) { setMsg({ type: 'error', text: getApiError(err, 'Could not cancel.') }) }
  }

  const store = stores.find((s) => String(storeIdOf(s)) === storeId)
  const openTime = hhmm(store?.openingTime) || OPEN_TIME
  const closeTime = hhmm(store?.closingTime) || CLOSE_TIME
  const visibleSlots = slots.filter((s) => isWithinHours(s, store))

  return (
    <main className="mx-auto max-w-[1280px] px-4 pb-24 pt-12 md:px-14 md:pt-16">
      <h1 className="font-display text-5xl font-medium text-forest-900 md:text-[64px]">Meet us in store</h1>
      <span className="my-6 block h-px w-14 bg-gold-400" />
      <p className="max-w-xl text-muted">Try your size and your pet’s size together, and pick up online orders. Open daily {formatTime(OPEN_TIME)} to {formatTime(CLOSE_TIME)}.</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1fr]">
        <form onSubmit={submit} noValidate className="space-y-4 border border-line bg-ivory p-8">
          {loading && <p className="text-muted">Loading stores</p>}
          <label className="block text-sm text-muted">Store
            <select value={storeId} onChange={(e) => { setStoreId(e.target.value); setSlotId('') }} className={field}>
              {stores.map((s) => <option key={storeIdOf(s)} value={storeIdOf(s)}>{s.name ?? s.storeName}{s.city ? `, ${s.city}` : ''}</option>)}
            </select>
          </label>
          {store && <p className="text-sm text-muted">{[store.address ?? store.addressLine1, store.city, store.pincode].filter(Boolean).join(', ')}</p>}
          <label className="block text-sm text-muted">Date
            <input type="date" value={date} min={dateText(0)} max={dateText(MAX_DAYS_AHEAD)} onChange={(e) => { setDate(e.target.value); setSlotId('') }} className={field} />
          </label>
          <div>
            <p className="text-sm text-muted">Available slots</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {visibleSlots.length === 0 && <p className="text-sm text-muted">No slots for this selection.</p>}
              {visibleSlots.map((s) => (
                <button key={slotIdOf(s)} type="button" aria-pressed={String(slotIdOf(s)) === String(slotId)} onClick={() => setSlotId(String(slotIdOf(s)))}
                  className={`rounded-sm border px-4 py-2 text-sm ${String(slotIdOf(s)) === String(slotId) ? 'border-forest-900 bg-forest-900 text-white' : 'border-line bg-white hover:border-forest-900'}`}>
                  {slotLabel(s)}
                </button>
              ))}
            </div>
          </div>
          <label className="block text-sm text-muted">Your name<input value={name} onChange={(e) => setName(e.target.value)} className={field} /></label>
          <label className="block text-sm text-muted">Phone<input value={phone} maxLength={10} inputMode="numeric" onChange={(e) => setPhone(e.target.value)} className={field} /></label>
          {msg.text && <p className={`text-sm ${msg.type === 'ok' ? 'text-forest-800' : 'text-red-700'}`} role="status">{msg.text}</p>}
          <button type="submit" className={`${primaryButton} w-full`}>Book a store visit</button>
        </form>

        <section>
          <h2 className="font-display text-3xl text-forest-900">Your visits</h2>
          {bookings.length === 0 && <p className="mt-3 text-muted">No bookings yet.</p>}
          <ul className="mt-4 space-y-3">
            {bookings.map((b) => {
              const status = b.status ?? 'BOOKED'
              return (
                <li key={bookingIdOf(b)} className="flex items-center justify-between gap-4 border border-line p-5">
                  <div>
                    <p className="font-semibold">{b.storeName ?? b.store?.name ?? 'Zenve store'}</p>
                    <p className="text-sm text-muted">{slotLabel(b.slot ?? b)} · {status}</p>
                  </div>
                  {status !== 'CANCELLED' && <button type="button" onClick={() => cancel(bookingIdOf(b))} className={`${outlineDarkButton} !px-5 !py-2`}>Cancel</button>}
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </main>
  )
}

export default StorePage
