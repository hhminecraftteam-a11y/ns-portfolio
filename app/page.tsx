import React from 'react'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Process from '../components/Process'
import Stack from '../components/Stack'
import Pricing from '../components/Pricing'
import Testimonials from '../components/Testimonials'

export default function Home() {
  return (
    <div id="top" className="overflow-x-hidden">
      <Hero />
      <Projects />
      <Process />
      <Stack />
      <Pricing />
      <Testimonials />
    </div>
  )
}