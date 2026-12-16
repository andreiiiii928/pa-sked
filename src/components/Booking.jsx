import { useState } from 'react'
import Button from './Button'
import { times } from '../data'

export default function Booking({ court, bookings, onConfirm }) {
  const [step, setStep] = useState('details')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [method, setMethod] = useState('GCash')
  const now = new Date()
  const today = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  const taken = (t) => bookings.some((b) => b.court.id === court.id && b.date === date && b.time === t)
  const chip = (on) => `rounded-xl border p-3 text-sm disabled:opacity-30 ${on ? 'border-brand bg-brand text-white' : 'border-slate-200 bg-white'}`
  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-blue-50 py-10 text-center text-6xl">{court.icon}</div>
      <h2 className="text-xl font-bold">{court.name}</h2>
      <p className="text-slate-500">{court.sport} court in {court.area}, ₱{court.price} per hour</p>
      {step === 'details' && <Button onClick={() => setStep('schedule')}>Book this court</Button>}
      {step === 'schedule' && <>
        <input type="date" min={today} value={date} onChange={(e) => { setDate(e.target.value); setTime('') }} className="w-full rounded-xl bg-white p-3" />
        <div className="grid grid-cols-3 gap-2">
          {times.map((t) => <button key={t} disabled={taken(t)} onClick={() => setTime(t)} className={chip(t === time)}>{t}</button>)}
        </div>
        <Button disabled={!date || !time} onClick={() => setStep('payment')}>{date && time ? 'Continue to payment' : 'Pick a date and time'}</Button>
      </>}
      {step === 'payment' && <>
        <p className="font-semibold">{date} at {time}: ₱{court.price}</p>
        <div className="grid grid-cols-3 gap-2">
          {['GCash', 'Maya', 'Cash'].map((m) => <button key={m} onClick={() => setMethod(m)} className={chip(m === method)}>{m}</button>)}
        </div>
        <Button onClick={() => { onConfirm({ id: Date.now(), court, date, time, method }); setStep('done') }}>Confirm booking</Button>
      </>}
      {step === 'done' && <p className="rounded-2xl bg-green-50 p-4 text-center font-semibold text-green-700">✓ Booking confirmed for {date} at {time}</p>}
    </div>
  )
}
