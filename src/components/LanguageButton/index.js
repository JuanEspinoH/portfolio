'use client'
import React, { useEffect } from 'react'
import styles from './style.module.css'

const Index = ({ idioma, setIdioma }) => {
  useEffect(() => {}, [idioma])

  return (
    <div
      className={styles.container}
      onClick={() =>
        setIdioma((prev) => {
          if (prev === 1) {
            return 0
          } else {
            return 1
          }
        })
      }
    >
      <p>{`${idioma == 1 ? 'ES' : 'EN'}`}</p>
    </div>
  )
}

export default Index
