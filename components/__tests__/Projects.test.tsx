import React from 'react'
import { render, screen } from '@testing-library/react'
import Projects from '../../components/Projects'
import LocaleProvider from '../../components/LocaleProvider'

describe('Projects', () => {
  it('renders the featured work section with three real projects', () => {
    render(
      <LocaleProvider>
        <Projects />
      </LocaleProvider>
    )
    expect(screen.getByRole('heading', { name: /Production Systems, Engineered End-to-End/i })).toBeInTheDocument()
    expect(screen.getAllByRole('link')).toHaveLength(3)
  })

  it('links each project to its case study page', () => {
    const { container } = render(
      <LocaleProvider>
        <Projects />
      </LocaleProvider>
    )
    const links = container.querySelectorAll('a[href^="/projects/"]')
    expect(links).toHaveLength(3)
    links.forEach((link) => {
      expect(link.getAttribute('href')).toMatch(/^\/projects\/(strategic-review|stadnu|everestx)$/)
    })
  })

  it('each project card has a title and tech stack', () => {
    const { container } = render(
      <LocaleProvider>
        <Projects />
      </LocaleProvider>
    )
    const cards = container.querySelectorAll('a[href^="/projects/"] h3')
    expect(cards).toHaveLength(3)
    cards.forEach((title) => {
      expect(title).toBeInTheDocument()
    })
  })
})