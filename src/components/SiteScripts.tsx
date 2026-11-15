'use client'

import { useEffect } from 'react'

const scripts = [
  '/scholar/assets/js/navigation.js',
  '/scholar/vendor/jquery/jquery.min.js',
  '/scholar/vendor/bootstrap/js/bootstrap.min.js',
  '/scholar/assets/js/isotope.min.js',
  '/scholar/assets/js/owl-carousel.js',
  '/scholar/assets/js/custom.js',
  '/scholar/assets/js/rosa-sul.js',
]

let initialization: Promise<void> | undefined

async function initialize() {
  for (const src of scripts) {
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement('script')
      script.src = src
      script.onload = () => resolve()
      script.onerror = () => reject(new Error(`Falha ao carregar ${src}`))
      document.body.append(script)
    })
  }
}

export function SiteScripts() {
  useEffect(() => {
    initialization ??= initialize()
    void initialization.catch(console.error)
  }, [])

  return null
}
