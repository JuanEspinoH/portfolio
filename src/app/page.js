'use client'
import { useEffect, useState } from 'react'
import styles from './page.module.css'
import Intro from '../components/Intro'
import Description from '../components/Description'
import Projects from '../components/Projects'
import Footer from '../components/Footer'
import LenguageButton from '../components/LanguageButton'

export default function Home() {
  const [idioma, setIdioma] = useState(0)
  useEffect(() => {
    ;(async () => {
      const LocomotiveScroll = (await import('locomotive-scroll')).default
      const locomotiveScroll = new LocomotiveScroll()
    })()
  }, [])

  return (
    <main className={styles.main}>
      <LenguageButton idioma={idioma} setIdioma={setIdioma} />
      <Intro idioma={idioma} />
      <Description idioma={idioma} />
      <Projects idioma={idioma} />
      <Footer idioma={idioma} />
    </main>
  )
}
