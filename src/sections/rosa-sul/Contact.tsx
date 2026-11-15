'use client'

import type { FormEvent } from 'react'
import { Icon } from '@/components/Icon'
import { whatsappHref } from '@/components/whatsapp'

function sendQuote(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const fields = new FormData(event.currentTarget)
  const name = String(fields.get('name') ?? '').trim()
  const address = String(fields.get('address') ?? '').trim()
  const service = String(fields.get('service') ?? '').trim()
  const message = [
    'Olá, equipe da Nítiva! Gostaria de pedir um orçamento.',
    '',
    `Serviço: ${service}`,
    `Nome: ${name}`,
    `Endereço do atendimento: ${address}`,
    '',
    'Posso enviar uma foto da peça para ajudar na avaliação.',
  ].join('\n')

  window.open(whatsappHref(message), '_blank', 'noopener,noreferrer')
}

export function Contact() {
  return (
    <section aria-labelledby="contact-title" className="contact-us section" id="contact">
      <div className="container">
        <div className="row">
          <div className="col-lg-6  align-self-center">
            <div className="section-heading">
              <p className="section-eyebrow"><img src="/scholar/assets/images/water-drop.svg" width="16" height="16" alt="" />Contato</p>
              <h2 id="contact-title">Orçamento de higienização</h2>
              <p>Preencha seus dados e escolha o serviço para pedir um orçamento pelo WhatsApp.</p>
              <div className="special-offer">
                <span className="offer" aria-hidden="true"></span>
                <h6><em>WhatsApp</em></h6>
                <h3>Fale com a <em>Nítiva</em></h3>
                <a href={whatsappHref('Olá, equipe da Nítiva! Preciso de ajuda para escolher o serviço para a minha peça.')} target="_blank" rel="noopener noreferrer" aria-label="Conversar com a Nítiva pelo WhatsApp"><Icon name="whatsapp" /></a>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="contact-us-content">
              <form id="contact-form" method="post" onSubmit={sendQuote}>
                <div className="quote-fields">
                  <label htmlFor="quote-name">Seu nome</label>
                  <input id="quote-name" name="name" autoComplete="name" placeholder="Ex.: Maria Silva" required pattern=".*\S.*" maxLength={120} />
                  <label htmlFor="quote-address">Endereço do atendimento</label>
                  <input id="quote-address" name="address" autoComplete="street-address" placeholder="Rua, número, bairro e cidade" required pattern=".*\S.*" maxLength={240} />
                  <label htmlFor="quote-service">Serviço desejado</label>
                  <select defaultValue="" id="quote-service" name="service" required>
                    <option value="" disabled>Selecione o serviço</option>
                    <option>Higienização de sofá</option>
                    <option>Higienização de colchão</option>
                    <option>Higienização de tapete</option>
                    <option>Higienização de poltrona</option>
                    <option>Impermeabilização de estofados</option>
                  </select>
                  <button type="submit" id="form-submit" className="orange-button quote-cta">
                    <Icon name="whatsapp" /> Enviar pelo WhatsApp
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
