"use client"
import { useEffect } from 'react'

export default function ScrollParallax(){
  useEffect(()=>{
    let raf = 0
    function update(){
      const y = window.scrollY || 0
      // store with px unit so CSS calc works reliably
      document.documentElement.style.setProperty('--scroll-y', `${y}px`)
      raf = requestAnimationFrame(update)
    }
    raf = requestAnimationFrame(update)
    return ()=> cancelAnimationFrame(raf)
  },[])
  return null
}
