import { useState, useEffect } from 'react'
import breackPointHandler from './utils'

function getWindowDimensions() {
  if (typeof window === 'undefined') {
    // SSR: Next.js server-side rendering
    return {
      width: 0,
      height: 0,
    }
  }
  return {
    width: window.innerWidth,
    height: window.innerHeight,
  }
}

export default function useWindowDimensions() {
  const [windowDimensions, setWindowDimensions] = useState(
    getWindowDimensions()
  )

  useEffect(() => {
    function handleResize() {
      setWindowDimensions(getWindowDimensions())
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return windowDimensions
}
