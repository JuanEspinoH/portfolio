import React from 'react'
import styles from './style.module.css'
import LinkedinIcon from '../IconImg/LinkedinIcon/LinkedinIcon.js'
import GithubIcon from '../IconImg/GithubIcon.js/index.js'
import DownloadIcon from '../IconImg/DownloadIcon'
import { idiomas } from '@/idioma'

function index({ idioma }) {
  return (
    <div className={styles.container}>
      <h3>{`${idiomas[idioma].footer.title}`}</h3>
      <div className={styles.iconContainer}>
        <LinkedinIcon idioma={idioma} />
        <GithubIcon idioma={idioma} />
        <DownloadIcon idioma={idioma} />
      </div>
    </div>
  )
}

export default index
