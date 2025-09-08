import React from 'react'
import Image from 'next/image'
import styles from './style.module.css'
import githubImage from '../../../../public/github_.png'
import Link from 'next/link'

const GithubIcon = ({ idioma }) => {
  return (
    <Link href="https://github.com/JuanEspinoH" target="_blank">
      <div className={styles.container}>
        <Image src={githubImage} alt="Linkedin icon" width={200} height={200} />
      </div>
    </Link>
  )
}

export default GithubIcon
