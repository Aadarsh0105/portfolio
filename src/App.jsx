import React, { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Education from './components/Education'

export default function App(){
  const [dark, setDark] = useState(() => {
    const v = localStorage.getItem('dark')
    return v === 'true' ? true : false
  })
  useEffect(()=> {
    const root = document.documentElement
    if(dark){
      root.classList.add('dark')
      document.body.classList.add('bg-slate-900','text-slate-100')
    } else {
      root.classList.remove('dark')
      document.body.classList.remove('bg-slate-900','text-slate-100')
    }
  }, [dark])

  return (
    <>
      <Nav dark={dark} setDark={setDark} />
      <main className="pt-16">
        <Hero />
        <Skills />
        <Experience />
        <Education />
        <Projects />
      </main>
      <Footer />
    </>
  )
}