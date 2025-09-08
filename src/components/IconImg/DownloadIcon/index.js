import React from 'react'
import Image from 'next/image'
import styles from './style.module.css'
import downloadImage from '../../../../public/images/download_.png'
import Link from 'next/link'

const DownloadIcon = ({ idioma }) => {
  return (
    <Link href="/CV-EN-2.pdf" download="CV-EN-2.pdf" target="_blank">
      <div className={styles.container}>
        <Image
          src={downloadImage}
          alt="download icon"
          width={200}
          height={200}
        />
      </div>
    </Link>
  )
}

export default DownloadIcon
