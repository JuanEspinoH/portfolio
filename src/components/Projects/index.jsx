import React, { useState, useLayoutEffect, useRef } from 'react'
import Link from 'next/link'
import styles from './style.module.css'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { idiomas } from '@/idioma'

const projects = [
  {
    title: 'Workland',
    src: 'valle_de_la_muerte.jpeg',
    url: 'https://workland-x001.onrender.com/',
  },
  {
    title: 'Workland',
    src: 'worklandPort.png',
    url: 'https://workland-x001.onrender.com/',
  },
  {
    title: 'Bienes Raices',
    src: 'bienesRaicesPort.png',
    url: 'https://bienes-raices-2-inky.vercel.app',
  },
  {
    title: 'Pendiente',
    src: 'miscani_lake.jpeg',
    url: '',
  },
  {
    title: 'Pendiente',
    src: 'miniques_lagoon.jpg',

    url: '',
  },
]

export default function Index({ idioma }) {
  const [selectedProject, setSelectedProject] = useState(0)
  const container = useRef(null)
  const imageContainer = useRef(null)

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    ScrollTrigger.create({
      trigger: imageContainer.current,
      pin: true,
      start: 'top-=100px',
      end: document.body.innerHeight + 400,
    })
  }, [])

  return (
    <div ref={container} className={styles.projects}>
      <div className={styles.projectDescription}>
        <div ref={imageContainer} className={styles.imageContainer}>
          <Image
            src={`/images/${projects[selectedProject].src}`}
            fill={true}
            alt="project image"
            priority={true}
          />
        </div>
        <div className={styles.column}>
          <h3>{`${idiomas[idioma].proyectos.titleColUno}`}</h3>
          {idiomas[idioma].proyectos.techFront.map((item, index) => {
            return <p key={index}>{`${item}`}</p>
          })}
        </div>
        <div className={styles.column}>
          <h3>{`${idiomas[idioma].proyectos.titleColDos}`}</h3>

          {idiomas[idioma].proyectos.techBack.map((item, index) => {
            return <p key={index}>{`${item}`}</p>
          })}
        </div>
      </div>

      <div className={styles.projectList}>
        {projects.map((project, index) => {
          if (index === 0) return null
          return (
            <div
              key={index}
              onMouseOver={() => {
                setSelectedProject(index)
              }}
              className={styles.projectEl}
            >
              <Link
                href={project.url}
                target="_blank"
                style={{
                  textDecoration: 'none',
                  color: 'white',
                  cursor: 'pointer',
                }}
              >
                <h3>{project.title}</h3>
              </Link>
            </div>
          )
        })}
      </div>
    </div>
  )
}
