import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import fs from 'fs/promises'
import path from 'path'

export const runtime = 'nodejs'

const SENDGRID_KEY = process.env.SENDGRID_API_KEY
const MAILGUN_KEY = process.env.MAILGUN_API_KEY
const MAILGUN_DOMAIN = process.env.MAILGUN_DOMAIN || ''
const SMTP_HOST = process.env.SMTP_HOST
const SMTP_PORT = Number(process.env.SMTP_PORT || 587)
const SMTP_USER = process.env.SMTP_USER
const SMTP_PASS = process.env.SMTP_PASS
const SENDER = process.env.SENDER_EMAIL || 'no-reply@nazarka.dev'
const RECIPIENT = process.env.RECIPIENT_EMAIL || SENDER

// In-memory rate limiter: { ip -> { count, minuteCount, resetAt } }
// NOTE: resets on server restart. Swap for Redis in production.
const RATE_LIMIT_MAP = new Map<string, { count: number; resetAt: number; minuteCount: number; minuteAt: number }>()
const MAX_PER_HOUR = 5
const MAX_PER_MINUTE = 3

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

type Payload = {
  name?: unknown
  email?: unknown
  message?: unknown
  website?: unknown
}

function getIp(req: Request): string {
  const fwd = req.headers.get('x-forwarded-for')
  if (fwd) return fwd.split(',')[0].trim()
  return req.headers.get('x-real-ip') || req.headers.get('host') || 'unknown'
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function validate(data: Payload): { ok: true; value: { name: string; email: string; message: string } } | { ok: false; error: string } {
  const name = typeof data.name === 'string' ? data.name.trim() : ''
  const email = typeof data.email === 'string' ? data.email.trim() : ''
  const message = typeof data.message === 'string' ? data.message.trim() : ''

  if (!name || name.length < 2 || name.length > 100) return { ok: false, error: 'invalid_name' }
  if (!email || email.length > 320 || !EMAIL_RE.test(email)) return { ok: false, error: 'invalid_email' }
  if (!message || message.length < 10 || message.length > 5000) return { ok: false, error: 'invalid_message' }
  return { ok: true, value: { name, email, message } }
}

function htmlBody(name: string, email: string, message: string): string {
  return [
    `<p><strong>Name:</strong> ${escapeHtml(name)}</p>`,
    `<p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p>`,
    `<p><strong>Message:</strong></p>`,
    `<blockquote style="white-space:pre-wrap;border-left:3px solid #6366f1;padding-left:12px;margin:0;">${escapeHtml(message)}</blockquote>`,
  ].join('\n')
}

async function sendViaSendGrid(name: string, email: string, message: string): Promise<boolean> {
  if (!SENDGRID_KEY) return false
  const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
    method: 'POST',
    headers: { Authorization: `Bearer ${SENDGRID_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      personalizations: [{ to: [{ email: RECIPIENT }] }],
      from: { email: SENDER, name: 'NS Portfolio' },
      replyTo: { email, name },
      subject: `New contact from ${name}`,
      content: [{ type: 'text/html', value: htmlBody(name, email, message) }],
    }),
  })
  if (!res.ok) console.error('SendGrid error:', await res.text())
  return res.ok
}

async function sendViaMailgun(name: string, email: string, message: string): Promise<boolean> {
  if (!MAILGUN_KEY || !MAILGUN_DOMAIN) return false
  const body = new URLSearchParams({
    from: `NS Portfolio <${SENDER}>`,
    to: RECIPIENT,
    'h:Reply-To': `${name} <${email}>`,
    subject: `New contact from ${name}`,
    html: htmlBody(name, email, message),
  })
  const res = await fetch(`https://api.mailgun.net/v3/${MAILGUN_DOMAIN}/messages`, {
    method: 'POST',
    headers: { Authorization: 'Basic ' + Buffer.from(`api:${MAILGUN_KEY}`).toString('base64') },
    body,
  })
  if (!res.ok) console.error('Mailgun error:', await res.text())
  return res.ok
}

async function sendViaSmtp(name: string, email: string, message: string): Promise<boolean> {
  if (!SMTP_HOST || !SMTP_USER) return false
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS || '' },
  })
  try {
    await transporter.sendMail({
      from: `NS Portfolio <${SENDER}>`,
      to: RECIPIENT,
      replyTo: `${name} <${email}>`,
      subject: `New contact from ${name}`,
      html: htmlBody(name, email, message),
    })
    return true
  } catch (err) {
    console.error('SMTP error:', err)
    return false
  }
}

async function storeSubmission(entry: Record<string, unknown>): Promise<void> {
  try {
    const file = path.join(process.cwd(), 'data', 'messages.json')
    let list: unknown[] = []
    try {
      list = JSON.parse(await fs.readFile(file, 'utf-8'))
      if (!Array.isArray(list)) list = []
    } catch { /* first write */ }
    list.push(entry)
    await fs.mkdir(path.dirname(file), { recursive: true })
    await fs.writeFile(file, JSON.stringify(list, null, 2), 'utf-8')
  } catch (err) {
    // Storage must never break the request
    console.error('Failed to store message:', err)
  }
}

export async function POST(req: Request) {
  try {
    const raw = await req.json().catch(() => null)
    if (!raw || typeof raw !== 'object') {
      return NextResponse.json({ ok: false, error: 'invalid_payload' }, { status: 400 })
    }
    const data = raw as Payload

    // Honeypot: hidden field filled by bots only
    if (typeof data.website === 'string' && data.website.trim() !== '') {
      console.warn('Honeypot filled, rejecting bot submission')
      return NextResponse.json({ ok: false, error: 'bot' }, { status: 403 })
    }

    // Rate limit by IP
    const ip = getIp(req)
    const now = Date.now()
    let record = RATE_LIMIT_MAP.get(ip)
    if (!record || now > record.resetAt) {
      record = { count: 0, resetAt: now + 60 * 60 * 1000, minuteCount: 0, minuteAt: now + 60 * 1000 }
      RATE_LIMIT_MAP.set(ip, record)
    }
    record.count += 1
    if (now > record.minuteAt) {
      record.minuteCount = 0
      record.minuteAt = now + 60 * 1000
    }
    record.minuteCount += 1
    if (record.count > MAX_PER_HOUR || record.minuteCount > MAX_PER_MINUTE) {
      console.warn('Rate limit exceeded for', ip)
      return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 })
    }

    // Keep map bounded
    if (RATE_LIMIT_MAP.size > 10_000) {
      for (const [key, r] of RATE_LIMIT_MAP) if (now > r.resetAt) RATE_LIMIT_MAP.delete(key)
    }

    const validation = validate(data)
    if (!validation.ok) {
      return NextResponse.json({ ok: false, error: validation.error }, { status: 400 })
    }
    const { name, email, message } = validation.value

    const entry = { id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, name, email, message, ip, receivedAt: new Date().toISOString() }
    await storeSubmission(entry)

    // Delivery priority: SendGrid -> Mailgun -> SMTP -> log-only fallback
    let delivered = false
    let provider = 'none'
    if (await sendViaSendGrid(name, email, message)) { delivered = true; provider = 'sendgrid' }
    else if (await sendViaMailgun(name, email, message)) { delivered = true; provider = 'mailgun' }
    else if (await sendViaSmtp(name, email, message)) { delivered = true; provider = 'smtp' }

    if (!delivered) {
      console.log('No mail provider configured — message stored locally. Entry id:', entry.id)
    }

    return NextResponse.json({ ok: true, provider })
  } catch (err) {
    console.error('Contact handler error:', err)
    return NextResponse.json({ ok: false, error: 'server_error' }, { status: 500 })
  }
}
