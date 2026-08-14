"use client"
import React, { useState } from 'react'
import { useT } from './LocaleProvider'
import { Check, AlertCircle } from 'lucide-react'

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'validation' | 'tooFast'

const LOCK_MS = 30_000

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

type FieldErrors = {
  name?: string
  email?: string
  message?: string
}

type FieldName = keyof FieldErrors

export default function ContactForm({ onDone }: { onDone?: () => void }) {
  const t = useT()

  function validateField(name: string, value: string): string | undefined {
    const trimmed = value.trim()
    switch (name) {
      case 'name':
        if (!trimmed) return t('contact.nameRequired')
        if (trimmed.length < 2) return t('contact.nameMin')
        return undefined
      case 'email':
        if (!trimmed) return t('contact.emailRequired')
        if (!EMAIL_RE.test(trimmed)) return t('contact.emailInvalid')
        return undefined
      case 'message':
        if (!trimmed) return t('contact.messageRequired')
        if (trimmed.length < 10) return t('contact.messageMin')
        if (trimmed.length > 5000) return t('contact.messageMax')
        return undefined
      default:
        return undefined
    }
  }

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const emptyTouched: Partial<Record<FieldName, boolean>> = {}
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>(emptyTouched)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [validFields, setValidFields] = useState<Record<string, boolean>>({})

  const handleBlur = (field: FieldName) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validateField(field, getValue(field)) }))
  }

  const handleChange = (field: FieldName, value: string) => {
    if (field === 'name') setName(value)
    else if (field === 'email') setEmail(value)
    else setMsg(value)

    // Real-time feedback only after the field has been touched
    if (touched[field]) {
      const err = validateField(field, value)
      setErrors((prev) => ({ ...prev, [field]: err }))
      setValidFields((prev) => ({ ...prev, [field]: !err }))
    }
  }

  function getValue(field: FieldName): string {
    if (field === 'name') return name
    if (field === 'email') return email
    return msg
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (status === 'sending') return

    // Validate all fields
    const validationErrors: FieldErrors = {
      name: validateField('name', name),
      email: validateField('email', email),
      message: validateField('message', msg),
    }
    setTouched({ name: true, email: true, message: true })
    setErrors(validationErrors)
    setValidFields({
      name: !validationErrors.name,
      email: !validationErrors.email,
      message: !validationErrors.message,
    })

    if (validationErrors.name || validationErrors.email || validationErrors.message) {
      setStatus('validation')
      return
    }

    try {
      const last = Number(localStorage.getItem('ns_contact_last') || '0')
      if (last && Date.now() - last < LOCK_MS) {
        setStatus('tooFast')
        return
      }
    } catch { /* ignore */ }

    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name, email, message: msg, website }),
      })
      if (res.status === 429) {
        setStatus('tooFast')
        return
      }
      if (res.status === 403) {
        // bot detected
        setStatus('sent')
        if (onDone) onDone()
        return
      }
      if (!res.ok) {
        setStatus('error')
        return
      }
      try { localStorage.setItem('ns_contact_last', String(Date.now())) } catch { /* ignore */ }
      setStatus('sent')
      setName('')
      setEmail('')
      setMsg('')
      setTouched(emptyTouched)
      setErrors({})
      setValidFields({})
      if (onDone) onDone()
    } catch {
      setStatus('error')
    }
  }

  const baseInput =
    'appearance-none rounded-xl border bg-transparent px-4 py-3 w-full text-white text-sm leading-relaxed focus:outline-none focus:ring-2 transition-colors placeholder:text-slate-400'
  const stateInput = (field: 'name' | 'email' | 'message') => {
    if (touched[field] && !errors[field]) {
      return ` border-emerald-500/40 focus:ring-emerald-500/40`
    }
    if (touched[field] && errors[field]) {
      return ` border-rose-500/50 focus:ring-rose-500/50`
    }
    return ' border-white/10 focus:border-indigo-500 focus:ring-indigo-500/40'
  }
  const labelClass = 'block text-sm uppercase tracking-wider mb-2 text-slate-400'

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label className={labelClass} htmlFor="cf-name">
          {t('contact.name')}
        </label>
        <input
          id="cf-name"
          className={baseInput + stateInput('name')}
          name="name"
          value={name}
          onChange={(e) => handleChange('name', e.target.value)}
          onBlur={() => handleBlur('name')}
          aria-invalid={!!(touched.name && errors.name)}
          aria-describedby={errors.name ? 'cf-name-error' : undefined}
          required
          minLength={2}
          maxLength={100}
          autoComplete="name"
        />
        {touched.name && errors.name ? (
          <p id="cf-name-error" role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-rose-400">
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" /> {errors.name}
          </p>
        ) : touched.name && validFields.name ? (
          <p className="mt-2 flex items-center gap-1.5 text-xs text-emerald-400">
            <Check className="w-3.5 h-3.5" /> {t('contact.successName')}
          </p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="cf-email">
          {t('contact.email')}
        </label>
        <input
          id="cf-email"
          className={baseInput + stateInput('email')}
          name="email"
          type="email"
          value={email}
          onChange={(e) => handleChange('email', e.target.value)}
          onBlur={() => handleBlur('email')}
          aria-invalid={!!(touched.email && errors.email)}
          aria-describedby={errors.email ? 'cf-email-error' : undefined}
          required
          autoComplete="email"
        />
        {touched.email && errors.email ? (
          <p id="cf-email-error" role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-rose-400">
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" /> {errors.email}
          </p>
        ) : touched.email && validFields.email ? (
          <p className="mt-2 flex items-center gap-1.5 text-xs text-emerald-400">
            <Check className="w-3.5 h-3.5" /> {t('contact.successEmail')}
          </p>
        ) : null}
      </div>

      <div>
        <label className={labelClass} htmlFor="cf-message">
          {t('contact.message')}
        </label>
        <textarea
          id="cf-message"
          className={baseInput + stateInput('message')}
          name="message"
          value={msg}
          onChange={(e) => handleChange('message', e.target.value)}
          onBlur={() => handleBlur('message')}
          aria-invalid={!!(touched.message && errors.message)}
          aria-describedby={errors.message ? 'cf-message-error' : undefined}
          rows={5}
          maxLength={5000}
          required
        />
        {touched.message && errors.message ? (
          <p id="cf-message-error" role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-rose-400">
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" /> {errors.message}
          </p>
        ) : touched.message && validFields.message ? (
          <p className="mt-2 flex items-center gap-1.5 text-xs text-emerald-400">
            <Check className="w-3.5 h-3.5" /> {t('contact.successMsg')}
          </p>
        ) : null}
      </div>

      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-48 -top-48 w-0 h-0 overflow-hidden">
        <input
          type="text"
          name="website"
          className="w-0 h-0 p-0 text-[0px]"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={status === 'sending'}
          className={`rounded-xl px-8 py-3 text-white font-semibold transition-all ${
            status === 'sending'
              ? 'opacity-50 cursor-not-allowed'
              : 'bg-gradient-to-r from-indigo-600 to-cyan-500 hover:opacity-90 hover:scale-[1.02] shadow-lg shadow-indigo-500/25'
          }`}
        >
          {status === 'sending' ? t('contact.sending') : t('contact.send')}
        </button>
      </div>

      <div role="status" aria-live="polite" className="mt-3 text-sm">
        {status === 'sent' && <p className="text-emerald-400">{t('contact.sent')}</p>}
        {status === 'error' && <p className="text-rose-400">{t('contact.error')}</p>}
        {status === 'validation' && <p className="text-amber-300">{t('contact.validation')}</p>}
        {status === 'tooFast' && <p className="text-yellow-300">{t('contact.tooFast')}</p>}
      </div>
    </form>
  )
}
