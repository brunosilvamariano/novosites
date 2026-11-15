'use client'

import { useState } from 'react'

const services = ['Higienização de sofás', 'Limpeza de colchões', 'Higienização de tapetes', 'Limpeza de poltronas', 'Impermeabilização de estofados']

export function ServicesMarquee() {
  const [paused, setPaused] = useState(false)

  return (
    <section className="section fun-facts services-marquee" aria-label="Serviços da Nítiva">
      <div className="container services-marquee-inner">
        <div className="services-marquee-window">
          <div className="services-marquee-track" data-paused={paused}>
            {[false, true].map(duplicate => (
              <ul key={String(duplicate)} className="services-marquee-list" aria-hidden={duplicate || undefined}>
                {services.map(service => <li key={service}>{service}</li>)}
              </ul>
            ))}
          </div>
        </div>
        <button className="services-marquee-toggle" type="button" aria-label="Pausar rolagem dos serviços" aria-pressed={paused} onClick={() => setPaused(!paused)}>
          <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
        </button>
      </div>
    </section>
  )
}
