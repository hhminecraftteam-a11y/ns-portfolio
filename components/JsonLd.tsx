import React from 'react'

export function JsonLd() {
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'NS — Nazar Semenenko',
      url: 'https://nazarka.dev',
      description:
        'Elite product engineering: bespoke web apps, AI integrations, Telegram automation and high-performance architectures.',
      inLanguage: 'en',
      publisher: {
        '@type': 'Person',
        name: 'Nazar Semenenko',
        url: 'https://t.me/nazarka_ceo',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'Nazar Semenenko',
      alternateName: 'NS',
      url: 'https://nazarka.dev',
      sameAs: ['https://t.me/nazarka_ceo'],
      jobTitle: 'AI Product Engineer & Founder',
      knowsAbout: [
        'Next.js',
        'TypeScript',
        'AI product development',
        'Telegram bot automation',
        'Full-stack architecture',
        'Prompt engineering',
      ],
    },
  ]

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}