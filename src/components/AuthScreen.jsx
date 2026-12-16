import { useState } from 'react'
import Button from './Button'
const field = 'w-full rounded-xl border border-slate-200 bg-white p-3'

export default function AuthScreen({ onLogin }) {
  const [isNew, setIsNew] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    if (isNew && !form.name.trim()) return setError('Enter your name.')
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Enter a valid email.')
    if (form.password.length < 6) return setError('Password needs at least 6 characters.')
    onLogin({ name: form.name.trim() || form.email.split('@')[0], email: form.email })
  }
  return (
    <form onSubmit={submit} noValidate className="space-y-3 p-6 pt-16">
      <h1 className="text-4xl font-bold text-brand">Pa-sked</h1>
      <p className="pb-4 text-slate-500">{isNew ? 'Create your account' : 'Log in to book a court'}</p>
      {isNew && <input name="name" placeholder="Full name" value={form.name} onChange={change} className={field} />}
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={change} className={field} />
      <input name="password" type="password" placeholder="Password" value={form.password} onChange={change} className={field} />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <Button>{isNew ? 'Create account' : 'Log in'}</Button>
      <button type="button" onClick={() => { setIsNew(!isNew); setError('') }} className="w-full text-sm text-brand">
        {isNew ? 'I already have an account' : 'Create an account'}
      </button>
    </form>
  )
}
