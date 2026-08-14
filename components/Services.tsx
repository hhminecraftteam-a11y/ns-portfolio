import React from 'react'

interface Service {
  id: number
  title: string
  description: string
  price: string
  features: string[]
}

const servicesData: Service[] = [
  {
    id: 1,
    title: 'AI Product Development',
    description:
      'End-to-end AI product development from MVP to production, including prompt engineering, LLM integration, and deployment.',
    price: 'Custom',
    features: [
      'Concept validation',
      'Prompt engineering',
      'LLM integration',
      'Deployment',
    ],
  },
  {
    id: 2,
    title: 'Next.js & Full-Stack Architectures',
    description:
      'Scalable web applications with Next.js App Router, Turbopack, and resilient backend integrations.',
    price: 'Custom',
    features: [
      'Type-safe APIs',
      'Resilient pipelines',
      'Turbopack optimization',
      'Deployment',
    ],
  },
  {
    id: 3,
    title: 'Strategic AI Consulting',
    description:
      'AI strategy workshops, product feasibility studies, and roadmap development for production-grade AI products.',
    price: 'Custom',
    features: [
      'AI readiness assessment',
      'Roadmap development',
      'Risk assessment',
      'Team training',
    ],
  },
]

export default function Services() {
  return (
    <section className="mb-20">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Service Offerings</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {servicesData.map((service) => (
          <div
            key={service.id}
            className="glass p-8 rounded-2xl border border-white/5 hover:border-indigo-500 transition-colors"
          >
            <h3 className="text-2xl font-bold text-indigo-400 mb-4">{service.title}</h3>
            <p className="text-slate-300 mb-6 leading-relaxed">
              {service.description}
            </p>
            <ul className="text-slate-300 space-y-2 text-sm">
              {service.features.map((feature) => (
                <li key={feature} className="flex items-start">
                  <span className="text-indigo-400 mr-3">•</span>
                  <span className="ml-2">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}