import React from 'react'
import Image from 'next/image'
import styles from './style.module.css'
import linkedinImage from '../../../../public/linkedin_.png'
import Link from 'next/link'

const LinkedinIcon = ({ idioma }) => {
  return (
    <Link href="https://www.linkedin.com/in/juanespinoh/" target="_blank">
      <div className={styles.container}>
        <Image
          src={linkedinImage}
          alt="Linkedin icon"
          width={200}
          height={200}
        />
      </div>
    </Link>
  )
}

export default LinkedinIcon
