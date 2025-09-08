'use client'
import React, { useLayoutEffect, useRef, useState } from 'react'
import styles from './style.module.css'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { idiomas } from '@/idioma'

export default function Index({ idioma }) {
  const background = useRef(null)
  const introImage = useRef(null)
  const [textIdioma, _] = useState(idiomas)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: document.documentElement,
        scrub: true,
        start: 'top',
        end: '+=500px',
      },
    })

    timeline
      .from(background.current, { clipPath: `inset(15%)` })
      .to(introImage.current, { height: '350px' }, 0)
  }, [])

  return (
    <div className={styles.homeHeader}>
      <div className={styles.backgroundImage} ref={background}>
        <Image
          src={'/images/background.jpeg'}
          fill={true}
          alt="background image"
          priority={true}
        />
      </div>
      <div className={styles.intro}>
        <div
          ref={introImage}
          data-scroll
          data-scroll-speed="0.3"
          className={styles.introImage}
        >
          <Image
            src={'/images/profile.jpg'}
            alt="intro image"
            fill={true}
            priority={true}
          />
        </div>
        <h1 data-scroll data-scroll-speed="0.7">
          {`${textIdioma[idioma].intro.title}`}
        </h1>
      </div>
    </div>
  )
}
