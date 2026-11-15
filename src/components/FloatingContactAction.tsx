'use client'

import { useEffect, useState } from 'react'
import { Icon } from '@/components/Icon'
import { whatsappHref } from '@/components/whatsapp'

export function FloatingContactAction() {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const contact = document.getElementById('contact')
    if (!contact) return

    let frame: number | undefined
    const update = () => {
      frame = undefined
      setShowBackToTop(contact.getBoundingClientRect().top < window.innerHeight * 0.8)
    }
    const scheduleUpdate = () => {
      frame ??= requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    return () => {
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      if (frame !== undefined) cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <a
      className={showBackToTop ? 'floating-quote floating-back-to-top' : 'floating-quote'}
      href={showBackToTop ? '#top' : whatsappHref('Olá, equipe da Nítiva! Quero tirar uma dúvida sobre higienização ou impermeabilização de uma peça. Posso enviar uma foto?')}
      target={showBackToTop ? undefined : '_blank'}
      rel={showBackToTop ? undefined : 'noopener noreferrer'}
      aria-label={showBackToTop ? 'Voltar ao topo' : 'Conversar com a Nítiva pelo WhatsApp'}
    >
      {showBackToTop ? (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19V5m-6 6 6-6 6 6" />
        </svg>
      ) : <Icon name="whatsapp" />}
    </a>
  )
}
